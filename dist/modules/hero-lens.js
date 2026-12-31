const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const settle = (value, target, threshold) => Math.abs(value - target) <= threshold;

const SVG_NS = 'http://www.w3.org/2000/svg';

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, String(value)));
  return el;
}

/**
 * Converts a closed ring of 2D points into a smooth C2 Catmull-Rom cubic Bezier SVG path.
 */
function pointsToSmoothPath(points) {
  const n = points.length;
  if (n < 3) return '';
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < n; i += 1) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];

    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return `${d} Z`;
}

/**
 * Builds an organic incompressible liquid-mercury / obsidian contour around (cx, cy).
 * - Preserves visual area while stretching along motion angle `angle`
 * - Adds subtle teardrop trailing inertia & damped elastic surface-tension wobble
 */
function buildMercuryPath({
  cx,
  cy,
  radius,
  stretch,
  angle,
  wobble,
  trail,
  time,
  reducedMotion,
}) {
  if (radius <= 0.5) return '';

  const segments = 24;
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const majorScale = 1 + stretch;
  const minorScale = 1 / Math.sqrt(majorScale); // area-preserving incompressible liquid
  const points = [];

  for (let i = 0; i < segments; i += 1) {
    const phi = (i / segments) * Math.PI * 2;
    const c = Math.cos(phi);
    const s = Math.sin(phi);

    // Subtle organic surface-tension harmonics (alive liquid mercury feel, never frantic)
    let organic = 1;
    if (!reducedMotion) {
      const breath = 0.014 * Math.sin(2 * phi + time * 1.9)
        + 0.009 * Math.sin(3 * phi - time * 1.45)
        + 0.005 * Math.cos(4 * phi + time * 2.35);

      // Elastic jelly oscillation excited when accelerating or stopping
      const elastic = wobble * (0.11 * Math.cos(2 * phi) + 0.045 * Math.cos(3 * phi - time * 6));

      // Subtle teardrop lag: trailing side (c < 0) pulls slightly longer when sweeping fast
      const teardrop = trail * (-0.11 * c + 0.055 * (2 * c * c - 1));

      organic = 1 + breath + elastic + teardrop;
    }

    // Local ellipse aligned with motion vector
    const lx = radius * majorScale * organic * c;
    const ly = radius * minorScale * organic * s;

    // Rotate back to Hero screen space
    const x = cx + lx * cosA - ly * sinA;
    const y = cy + lx * sinA + ly * cosA;
    points.push({ x, y });
  }

  return pointsToSmoothPath(points);
}

export function initHeroLens(root = document.querySelector('#heroLens')) {
  if (!root || root.dataset.heroLensReady === 'true') return;

  const revealLayer = root.querySelector('.hero-lens-reveal');
  const flipCard = root.querySelector('#heroFlipCard');
  const frontFace = root.querySelector('.hero-front-face');
  const aboutFace = root.querySelector('.hero-about-face');
  const titleNodes = root.querySelectorAll('.hero-content');
  if (!revealLayer || !flipCard || !frontFace || !aboutFace || !titleNodes.length) return;

  root.dataset.heroLensReady = 'true';

  const getMediaQuery = (query) => {
    if (typeof window.matchMedia === 'function') return window.matchMedia(query);
    return { matches: false, addEventListener() {}, addListener() {} };
  };
  const reducedMotion = getMediaQuery('(prefers-reduced-motion: reduce)');
  const finePointer = getMediaQuery('(hover: hover) and (pointer: fine)');
  const requestFrame = typeof window.requestAnimationFrame === 'function'
    ? window.requestAnimationFrame.bind(window)
    : (callback) => window.setTimeout(callback, 16);
  const cancelFrame = typeof window.cancelAnimationFrame === 'function'
    ? window.cancelAnimationFrame.bind(window)
    : window.clearTimeout.bind(window);

  // Mount synchronized SVG clipPath + liquid-mercury shadow & hairline specular rim
  const mercurySvg = createSvgEl('svg', {
    class: 'hero-mercury-layer',
    'aria-hidden': 'true',
    focusable: 'false',
  });
  const defs = createSvgEl('defs');
  const clipPathEl = createSvgEl('clipPath', {
    id: 'heroLiquidClip',
    clipPathUnits: 'userSpaceOnUse',
  });
  const clipPathShape = createSvgEl('path', { d: '' });
  clipPathEl.append(clipPathShape);

  const rimGrad = createSvgEl('linearGradient', {
    id: 'heroMercuryRimGrad',
    x1: '12%',
    y1: '8%',
    x2: '88%',
    y2: '92%',
  });
  rimGrad.append(
    createSvgEl('stop', { offset: '0%', 'stop-color': '#ffffff', 'stop-opacity': '0.52' }),
    createSvgEl('stop', { offset: '28%', 'stop-color': '#e2e8f0', 'stop-opacity': '0.18' }),
    createSvgEl('stop', { offset: '56%', 'stop-color': '#ffffff', 'stop-opacity': '0.03' }),
    createSvgEl('stop', { offset: '84%', 'stop-color': '#cbd5e1', 'stop-opacity': '0.16' }),
    createSvgEl('stop', { offset: '100%', 'stop-color': '#ffffff', 'stop-opacity': '0.36' }),
  );
  defs.append(clipPathEl, rimGrad);

  // Synchronized soft shadow silhouette underneath .hero-lens-reveal
  const shadowSvg = createSvgEl('svg', {
    class: 'hero-mercury-shadow-layer',
    'aria-hidden': 'true',
    focusable: 'false',
  });
  const shadowShape = createSvgEl('path', { class: 'hero-mercury-shadow-path', d: '' });
  shadowSvg.append(shadowShape);

  // Razor-thin metallic rim trace above .hero-lens-reveal
  const rimShape = createSvgEl('path', {
    class: 'hero-mercury-rim-path',
    d: '',
    fill: 'none',
    stroke: 'url(#heroMercuryRimGrad)',
    'stroke-width': '1.35',
  });
  mercurySvg.append(defs, rimShape);

  frontFace.insertBefore(shadowSvg, revealLayer);
  frontFace.append(mercurySvg);
  root.classList.add('has-mercury-clip');

  const target = { x: 50, y: 50, radius: 0 };
  const current = { x: 50, y: 50, radius: 0, opacity: 0 };
  const targetTitle = { x: 0, y: 0, rotateX: 0, rotateY: 0, rotateZ: 0 };
  const currentTitle = { x: 0, y: 0, rotateX: 0, rotateY: 0, rotateZ: 0 };
  const orbSafeGap = 14;

  // Liquid mercury spring physics state
  const physics = {
    prevPxX: null,
    prevPxY: null,
    vx: 0,
    vy: 0,
    speed: 0,
    prevSpeed: 0,
    angle: 0,
    stretch: 0,
    trail: 0,
    wobble: 0,
    wobbleVel: 0,
    lastFrameMs: 0,
  };

  let frameId = 0;
  let pointerInside = false;
  let heroInView = true;
  let flipped = false;
  let frameRect = null;
  let touchPointerId = null;
  let touchStartPoint = null;
  let touchMoved = false;
  let suppressNextClick = false;
  let flipTransitionTimer = 0;
  let isFlipTransitioning = false;
  let mobilePeekDelay = 0;
  let mobilePeekFrame = 0;
  let mobilePeekActive = false;
  let mobilePeekPlayed = false;
  let wasHeroOutOfView = false;

  const isMobileLensMode = () => !finePointer.matches || window.innerWidth <= 768;

  const resetMercuryPhysics = () => {
    physics.prevPxX = null;
    physics.prevPxY = null;
    physics.vx = 0;
    physics.vy = 0;
    physics.speed = 0;
    physics.prevSpeed = 0;
    physics.stretch = 0;
    physics.trail = 0;
    physics.wobble = 0;
    physics.wobbleVel = 0;
    physics.lastFrameMs = 0;
  };

  const syncSvgBounds = (rect) => {
    if (!rect) return;
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const vb = `0 0 ${w} ${h}`;
    if (mercurySvg.getAttribute('viewBox') !== vb) {
      mercurySvg.setAttribute('viewBox', vb);
      shadowSvg.setAttribute('viewBox', vb);
    }
  };

  const updateMercuryGeometry = (nowMs = performance.now()) => {
    const rect = frameRect || measureFrame();
    if (!rect || current.radius <= 0.5) {
      clipPathShape.setAttribute('d', '');
      rimShape.setAttribute('d', '');
      shadowShape.setAttribute('d', '');
      return;
    }

    syncSvgBounds(rect);

    const cx = (current.x / 100) * rect.width;
    const cy = (current.y / 100) * rect.height;

    const dt = physics.lastFrameMs ? clamp((nowMs - physics.lastFrameMs) / 1000, 0.008, 0.04) : 0.016;
    physics.lastFrameMs = nowMs;

    if (physics.prevPxX === null || physics.prevPxY === null) {
      physics.prevPxX = cx;
      physics.prevPxY = cy;
    }

    // Instantaneous pixel velocity (px/frame normalized to 60fps)
    const rawVx = (cx - physics.prevPxX) * (0.016 / dt);
    const rawVy = (cy - physics.prevPxY) * (0.016 / dt);
    physics.prevPxX = cx;
    physics.prevPxY = cy;

    // Smooth velocity tracking
    physics.vx += (rawVx - physics.vx) * 0.34;
    physics.vy += (rawVy - physics.vy) * 0.34;
    const nextSpeed = Math.hypot(physics.vx, physics.vy);
    const accel = nextSpeed - physics.prevSpeed;
    physics.prevSpeed = nextSpeed;
    physics.speed = nextSpeed;

    if (nextSpeed > 0.45) {
      const targetAngle = Math.atan2(physics.vy, physics.vx);
      // Shortest angular interpolation so fast direction reversals never spin wildly
      let deltaA = targetAngle - physics.angle;
      while (deltaA > Math.PI) deltaA -= Math.PI * 2;
      while (deltaA < -Math.PI) deltaA += Math.PI * 2;
      physics.angle += deltaA * 0.38;
    }

    // Liquid stretch responds strongly to glide speed, then springs back cleanly on stop
    const targetStretch = reducedMotion.matches ? 0 : clamp(nextSpeed * 0.0155, 0, 0.34);
    const targetTrail = reducedMotion.matches ? 0 : clamp(nextSpeed * 0.022, 0, 0.55);
    physics.stretch += (targetStretch - physics.stretch) * 0.22;
    physics.trail += (targetTrail - physics.trail) * 0.22;

    // Second-order damped spring for juicy liquid-mercury rebound when stopping/flicking
    if (!reducedMotion.matches) {
      physics.wobbleVel += clamp(accel * 0.065, -0.45, 0.45);
      const stiffness = 138;
      const damping = 10.2;
      const springForce = -stiffness * physics.wobble - damping * physics.wobbleVel;
      physics.wobbleVel += springForce * dt;
      physics.wobble = clamp(physics.wobble + physics.wobbleVel * dt, -1.1, 1.1);
    } else {
      physics.wobble = 0;
      physics.wobbleVel = 0;
    }

    const d = buildMercuryPath({
      cx,
      cy,
      radius: current.radius,
      stretch: physics.stretch,
      angle: physics.angle,
      wobble: physics.wobble,
      trail: physics.trail,
      time: nowMs * 0.001,
      reducedMotion: reducedMotion.matches,
    });

    clipPathShape.setAttribute('d', d);
    rimShape.setAttribute('d', d);
    shadowShape.setAttribute('d', d);
  };

  const cancelMobilePeek = ({ clearLens = false } = {}) => {
    if (mobilePeekDelay) {
      window.clearTimeout(mobilePeekDelay);
      mobilePeekDelay = 0;
    }
    if (mobilePeekFrame) {
      cancelFrame(mobilePeekFrame);
      mobilePeekFrame = 0;
    }
    if (mobilePeekActive) {
      mobilePeekActive = false;
      if (clearLens && !pointerInside) closePointerLens({ immediate: false, resetPosition: true });
    }
  };

  const scheduleMobilePeek = (delayMs = 550) => {
    if (mobilePeekPlayed || mobilePeekActive || mobilePeekDelay) return;
    if (!isMobileLensMode() || reducedMotion.matches || flipped || !heroInView) return;
    mobilePeekDelay = window.setTimeout(() => {
      mobilePeekDelay = 0;
      if (mobilePeekPlayed || flipped || pointerInside || document.hidden || !getViewportState() || !isMobileLensMode()) return;
      const rect = measureFrame();
      if (!rect) return;
      const peakRadius = Math.max(108, getResponsiveRadius(rect) * 0.96);
      if (peakRadius <= 12) return;
      mobilePeekPlayed = true;
      wasHeroOutOfView = false;
      mobilePeekActive = true;
      resetMercuryPhysics();
      const startTime = performance.now();
      const duration = 1850;
      const stepPeek = (now) => {
        if (!mobilePeekActive || flipped || pointerInside || document.hidden) {
          cancelMobilePeek({ clearLens: true });
          return;
        }
        const t = clamp((now - startTime) / duration, 0, 1);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const envelope = Math.sin(Math.PI * t);
        const radius = peakRadius * Math.pow(envelope, 0.58);
        const xPct = 18 + 64 * eased;
        const yPct = 47 + Math.sin(Math.PI * t) * 2;
        current.x = xPct;
        current.y = yPct;
        current.radius = radius;
        current.opacity = radius > 0.5 ? 1 : 0;
        writeLensVariables(now);
        if (t < 1) {
          mobilePeekFrame = requestFrame(stepPeek);
        } else {
          mobilePeekActive = false;
          mobilePeekFrame = 0;
          current.radius = 0;
          current.opacity = 0;
          resetMercuryPhysics();
          writeLensVariables(now);
        }
      };
      mobilePeekFrame = requestFrame(stepPeek);
    }, delayMs);
  };

  const writeLensVariables = (nowMs = performance.now()) => {
    const glassOpacity = clamp(current.radius / 26, 0, 1);
    root.style.setProperty('--lens-x', `${current.x.toFixed(2)}%`);
    root.style.setProperty('--lens-y', `${current.y.toFixed(2)}%`);
    root.style.setProperty('--lens-radius', `${current.radius.toFixed(1)}px`);
    root.style.setProperty('--lens-opacity', current.opacity.toFixed(3));
    root.style.setProperty('--lens-glass-opacity', glassOpacity.toFixed(3));
    updateMercuryGeometry(nowMs);
  };

  const writeTitleVariables = () => {
    const vars = [
      ['--title-x', `${currentTitle.x.toFixed(2)}px`],
      ['--title-y', `${currentTitle.y.toFixed(2)}px`],
      ['--title-rotate-x', `${currentTitle.rotateX.toFixed(2)}deg`],
      ['--title-rotate-y', `${currentTitle.rotateY.toFixed(2)}deg`],
      ['--title-rotate-z', `${currentTitle.rotateZ.toFixed(2)}deg`],
      ['--title-middle-x', `${(currentTitle.x * 0.12).toFixed(2)}px`],
      ['--title-middle-y', `${(currentTitle.y * 0.12).toFixed(2)}px`],
      ['--title-middle-rotate-x', `${(currentTitle.rotateX * 0.12).toFixed(2)}deg`],
      ['--title-middle-rotate-y', `${(currentTitle.rotateY * 0.12).toFixed(2)}deg`],
      ['--title-middle-rotate-z', `${(currentTitle.rotateZ * 0.12).toFixed(2)}deg`],
      ['--title-signature-x', `${(currentTitle.x * -0.24).toFixed(2)}px`],
      ['--title-signature-y', `${(currentTitle.y * -0.24).toFixed(2)}px`],
      ['--title-signature-rotate-x', `${(currentTitle.rotateX * -0.24).toFixed(2)}deg`],
      ['--title-signature-rotate-y', `${(currentTitle.rotateY * -0.24).toFixed(2)}deg`],
      ['--title-signature-rotate-z', `${(currentTitle.rotateZ * -0.24).toFixed(2)}deg`],
    ];
    vars.forEach(([name, value]) => root.style.setProperty(name, value));
  };

  const cancelMotion = () => {
    if (frameId) cancelFrame(frameId);
    frameId = 0;
  };

  const isSettled = () => !pointerInside
    && settle(current.x, target.x, 0.08)
    && settle(current.y, target.y, 0.08)
    && settle(current.radius, target.radius, 0.25)
    && settle(currentTitle.x, targetTitle.x, 0.08)
    && settle(currentTitle.y, targetTitle.y, 0.08)
    && settle(currentTitle.rotateX, targetTitle.rotateX, 0.08)
    && settle(currentTitle.rotateY, targetTitle.rotateY, 0.08)
    && settle(currentTitle.rotateZ, targetTitle.rotateZ, 0.08)
    && Math.abs(physics.wobble) < 0.004
    && Math.abs(physics.wobbleVel) < 0.004
    && physics.stretch < 0.003;

  const drawMotion = (nowMs = performance.now()) => {
    const positionSmoothing = reducedMotion.matches ? 1 : 0.115;
    const radiusSmoothing = reducedMotion.matches ? 1 : 0.16;
    const titleSmoothing = reducedMotion.matches ? 1 : 0.12;

    current.x += (target.x - current.x) * positionSmoothing;
    current.y += (target.y - current.y) * positionSmoothing;
    current.radius += (target.radius - current.radius) * radiusSmoothing;
    currentTitle.x += (targetTitle.x - currentTitle.x) * titleSmoothing;
    currentTitle.y += (targetTitle.y - currentTitle.y) * titleSmoothing;
    currentTitle.rotateX += (targetTitle.rotateX - currentTitle.rotateX) * titleSmoothing;
    currentTitle.rotateY += (targetTitle.rotateY - currentTitle.rotateY) * titleSmoothing;
    currentTitle.rotateZ += (targetTitle.rotateZ - currentTitle.rotateZ) * titleSmoothing;

    current.opacity = target.radius > 0 || current.radius > 0.5 ? 1 : 0;
    writeLensVariables(nowMs);
    writeTitleVariables();

    if (!isSettled()) {
      frameId = requestFrame(drawMotion);
      return;
    }

    current.x = target.x;
    current.y = target.y;
    current.radius = target.radius;
    currentTitle.x = targetTitle.x;
    currentTitle.y = targetTitle.y;
    currentTitle.rotateX = targetTitle.rotateX;
    currentTitle.rotateY = targetTitle.rotateY;
    currentTitle.rotateZ = targetTitle.rotateZ;
    current.opacity = target.radius > 0 ? 1 : 0;
    resetMercuryPhysics();
    writeLensVariables(nowMs);
    writeTitleVariables();
    frameId = 0;
  };

  const scheduleMotion = () => {
    if (!frameId) frameId = requestFrame(drawMotion);
  };

  const measureFrame = () => {
    const nextRect = root.getBoundingClientRect();
    frameRect = nextRect.width && nextRect.height ? nextRect : null;
    if (frameRect) syncSvgBounds(frameRect);
    return frameRect;
  };

  const getViewportState = () => {
    const rect = root.getBoundingClientRect();
    const topbarBottom = document.querySelector('.topbar')?.getBoundingClientRect().bottom || 0;
    return rect.bottom > topbarBottom && rect.top < window.innerHeight;
  };

  const getResponsiveRadius = (rect) => {
    const preferred = Math.min(162, Math.max(rect.width * 0.105, 112));
    const mobileLimit = rect.width <= 720 ? rect.width * 0.34 : Number.POSITIVE_INFINITY;
    const horizontalLimit = Math.max(0, rect.width / 2 - orbSafeGap);
    const verticalLimit = Math.max(0, rect.height / 2 - orbSafeGap);
    return Math.max(0, Math.min(preferred, mobileLimit, horizontalLimit, verticalLimit));
  };

  const setTitleTarget = (x, y, rect) => {
    const normalizedX = clamp((x / rect.width) * 2 - 1, -1, 1);
    const normalizedY = clamp((y / rect.height) * 2 - 1, -1, 1);
    targetTitle.x = normalizedX * 32;
    targetTitle.y = normalizedY * 24;
    targetTitle.rotateX = normalizedY * -12;
    targetTitle.rotateY = normalizedX * 16;
    targetTitle.rotateZ = normalizedX * 5.2;
  };

  const canFollowPointer = (event) => {
    if (flipped || reducedMotion.matches) return false;
    if (event?.pointerType === 'touch') return event.pointerId === touchPointerId;
    return event?.pointerType === 'mouse'
      || event?.pointerType === 'pen'
      || finePointer.matches;
  };

  const beginTouchPointer = (event) => {
    cancelMobilePeek();
    wasHeroOutOfView = false;
    if (event.target.closest('a, button')) return;
    if (event.pointerType !== 'touch' || flipped || reducedMotion.matches) return;
    touchPointerId = event.pointerId;
    touchStartPoint = { x: event.clientX, y: event.clientY };
    touchMoved = false;
    frameRect = measureFrame();
    setPointerTarget(event);
  };

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch' && event.pointerId === touchPointerId && touchStartPoint) {
      const distance = Math.hypot(event.clientX - touchStartPoint.x, event.clientY - touchStartPoint.y);
      if (distance > 5) touchMoved = true;
    }
    setPointerTarget(event);
  };

  const setPointerTarget = (event) => {
    if (!heroInView || !canFollowPointer(event)) return;
    const rect = frameRect || measureFrame();
    if (!rect) return;

    const localX = clamp(event.clientX - rect.left, 0, rect.width);
    const localY = clamp(event.clientY - rect.top, 0, rect.height);
    const radius = getResponsiveRadius(rect);
    const x = clamp((localX / rect.width) * 100, 0, 100);
    const y = clamp((localY / rect.height) * 100, 0, 100);
    const safeX = clamp(localX, radius + orbSafeGap, rect.width - radius - orbSafeGap);
    const safeY = clamp(localY, radius + orbSafeGap, rect.height - radius - orbSafeGap);
    const safePercentX = (safeX / rect.width) * 100;
    const safePercentY = (safeY / rect.height) * 100;

    if (!pointerInside) {
      cancelMotion();
      resetMercuryPhysics();
      current.x = safePercentX;
      current.y = safePercentY;
      current.radius = 0;
      current.opacity = 1;
      currentTitle.x = 0;
      currentTitle.y = 0;
      currentTitle.rotateX = 0;
      currentTitle.rotateY = 0;
      currentTitle.rotateZ = 0;
      // Subtle liquid pop-in impulse on entry
      physics.wobbleVel = 2.6;
      pointerInside = true;
    }

    target.x = clamp(x, (radius + orbSafeGap) / rect.width * 100, 100 - (radius + orbSafeGap) / rect.width * 100);
    target.y = clamp(y, (radius + orbSafeGap) / rect.height * 100, 100 - (radius + orbSafeGap) / rect.height * 100);
    target.radius = radius;
    setTitleTarget(localX, localY, rect);
    root.classList.add('is-pointer-active');
    scheduleMotion();
  };

  const closePointerLens = ({ immediate = false, resetPosition = false } = {}) => {
    pointerInside = false;
    target.radius = 0;
    target.x = resetPosition ? 50 : current.x;
    target.y = resetPosition ? 50 : current.y;
    targetTitle.x = 0;
    targetTitle.y = 0;
    targetTitle.rotateX = 0;
    targetTitle.rotateY = 0;
    targetTitle.rotateZ = 0;
    root.classList.remove('is-pointer-active');

    if (immediate) {
      cancelMotion();
      resetMercuryPhysics();
      current.x = target.x;
      current.y = target.y;
      current.radius = 0;
      current.opacity = 0;
      currentTitle.x = 0;
      currentTitle.y = 0;
      currentTitle.rotateX = 0;
      currentTitle.rotateY = 0;
      currentTitle.rotateZ = 0;
      writeLensVariables();
      writeTitleVariables();
      return;
    }
    scheduleMotion();
  };

  const endTouchPointer = (event, options = {}) => {
    if (event?.pointerType === 'touch') {
      if (touchPointerId !== null && event.pointerId !== touchPointerId) return;
      suppressNextClick = touchMoved;
      touchPointerId = null;
      touchStartPoint = null;
      touchMoved = false;
    }
    closePointerLens(options);
  };

  const finishFlipTransition = () => {
    window.clearTimeout(flipTransitionTimer);
    flipTransitionTimer = 0;
    isFlipTransitioning = false;
    root.classList.remove('is-flipping');
    root.removeAttribute('aria-busy');
  };

  const beginFlipTransition = () => {
    window.clearTimeout(flipTransitionTimer);
    isFlipTransitioning = true;
    root.classList.add('is-flipping');
    root.setAttribute('aria-busy', 'true');
    const duration = Number.parseFloat(window.getComputedStyle(flipCard).transitionDuration) * 1000 || 0;
    flipTransitionTimer = window.setTimeout(finishFlipTransition, duration + 90);
  };

  const setFlipped = (nextValue) => {
    const nextFlipped = Boolean(nextValue);
    if (flipped === nextFlipped) return;
    cancelMobilePeek();
    flipped = nextFlipped;
    closePointerLens({ immediate: true, resetPosition: true });
    flipCard.classList.toggle('is-flipped', flipped);
    beginFlipTransition();
    root.setAttribute('aria-pressed', String(flipped));
    root.setAttribute('aria-label', flipped
      ? 'Hero：关于我，按 Enter 返回首页'
      : 'Hero：移动或触摸探索两套身份，按 Enter 查看关于我');
    frontFace.setAttribute('aria-hidden', String(flipped));
    aboutFace.setAttribute('aria-hidden', String(!flipped));
  };

  const toggleFlipped = () => {
    if (isFlipTransitioning) return;
    setFlipped(!flipped);
  };

  root.addEventListener('pointerdown', beginTouchPointer, { passive: true });
  root.addEventListener('pointerenter', (event) => {
    frameRect = measureFrame();
    setPointerTarget(event);
  }, { passive: true });
  root.addEventListener('pointermove', handlePointerMove, { passive: true });
  root.addEventListener('pointerup', endTouchPointer, { passive: true });
  root.addEventListener('pointerleave', (event) => endTouchPointer(event), { passive: true });
  root.addEventListener('pointercancel', (event) => endTouchPointer(event, { immediate: true }), { passive: true });

  root.addEventListener('click', (event) => {
    if (suppressNextClick) {
      suppressNextClick = false;
      event.preventDefault();
      return;
    }
    const protectedBackContent = event.target.closest('.hero-about-topline, .hero-about-layout, .hero-about-footer');
    if (flipped && protectedBackContent && !event.target.closest('.hero-about-return-prompt')) return;
    const interactive = event.target.closest('a, button, input, textarea, select, summary');
    if (interactive?.classList.contains('hero-about-back')) setFlipped(false);
    if (interactive?.classList.contains('hero-mobile-flip-btn')) setFlipped(true);
    if (interactive) return;
    toggleFlipped();
  });

  aboutFace.addEventListener('click', (event) => {
    if (!flipped || event.target.closest('.hero-about-return-prompt')) return;
    if (event.target.closest('.hero-about-topline, .hero-about-layout, .hero-about-footer')) {
      event.stopPropagation();
    }
  });
  root.addEventListener('keydown', (event) => {
    if (event.target !== root) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleFlipped();
    }
  });

  document.querySelectorAll('.nav a[href="#home"], .brand[href="#top"]').forEach((link) => {
    link.addEventListener('click', () => {
      setFlipped(false);
      mobilePeekPlayed = false;
      wasHeroOutOfView = false;
      cancelMobilePeek({ clearLens: true });
      scheduleMobilePeek(520);
    });
  });

  const handleScroll = () => {
    cancelMobilePeek({ clearLens: true });
    heroInView = getViewportState();
    frameRect = null;
    closePointerLens({ immediate: true, resetPosition: true });
    if (!heroInView) {
      wasHeroOutOfView = true;
      mobilePeekPlayed = false;
    } else if (wasHeroOutOfView && isMobileLensMode() && !flipped) {
      scheduleMobilePeek(380);
    }
  };

  const handleResize = () => {
    frameRect = null;
    heroInView = getViewportState();
    closePointerLens({ immediate: true, resetPosition: true });
    if (isMobileLensMode()) scheduleMobilePeek(450);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleResize, { passive: true });
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    heroInView = getViewportState();
    if (heroInView && isMobileLensMode() && !flipped) {
      mobilePeekPlayed = false;
      wasHeroOutOfView = false;
      cancelMobilePeek({ clearLens: true });
      scheduleMobilePeek(450);
    }
  }, { passive: true });
  window.addEventListener('blur', () => closePointerLens({ immediate: true, resetPosition: true }), { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      closePointerLens({ immediate: true, resetPosition: true });
      finishFlipTransition();
    }
  }, { passive: true });

  if (typeof window.IntersectionObserver === 'function') {
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      heroInView = entry.isIntersecting;
      if (!entry.isIntersecting) {
        wasHeroOutOfView = true;
        mobilePeekPlayed = false;
        cancelMobilePeek({ clearLens: true });
        closePointerLens({ immediate: true, resetPosition: true });
        finishFlipTransition();
      } else if (wasHeroOutOfView && isMobileLensMode() && !flipped) {
        scheduleMobilePeek(400);
      }
    }, { threshold: 0.35 });
    visibilityObserver.observe(root);
  }

  const syncCapability = () => {
    const isStatic = reducedMotion.matches;
    root.classList.toggle('is-static', isStatic);
    if (isStatic) closePointerLens({ immediate: true, resetPosition: true });
  };

  const addMediaListener = (mediaQuery, listener) => {
    if (typeof mediaQuery.addEventListener === 'function') mediaQuery.addEventListener('change', listener);
    else mediaQuery.addListener?.(listener);
  };
  addMediaListener(reducedMotion, syncCapability);
  addMediaListener(finePointer, syncCapability);

  heroInView = getViewportState();
  syncCapability();
  if (!heroInView) closePointerLens({ immediate: true, resetPosition: true });
  writeLensVariables();
  writeTitleVariables();
  frontFace.setAttribute('aria-hidden', 'false');
  aboutFace.setAttribute('aria-hidden', 'true');

  scheduleMobilePeek(550);
}
