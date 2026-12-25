const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const settle = (value, target, threshold) => Math.abs(value - target) <= threshold;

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

  const target = { x: 50, y: 50, radius: 0 };
  const current = { x: 50, y: 50, radius: 0, opacity: 0 };
  const targetTitle = { x: 0, y: 0, rotateX: 0, rotateY: 0, rotateZ: 0 };
  const currentTitle = { x: 0, y: 0, rotateX: 0, rotateY: 0, rotateZ: 0 };
  const orbSafeGap = 10;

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
      const startTime = performance.now();
      const duration = 1850;
      const stepPeek = (now) => {
        if (!mobilePeekActive || flipped || pointerInside || document.hidden) {
          cancelMobilePeek({ clearLens: true });
          return;
        }
        const t = clamp((now - startTime) / duration, 0, 1);
        // Smooth S-curve sweep with a gentle visual beat right over the center title
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const envelope = Math.sin(Math.PI * t);
        const radius = peakRadius * Math.pow(envelope, 0.58);
        const xPct = 18 + 64 * eased;
        const yPct = 47 + Math.sin(Math.PI * t) * 2;
        current.x = xPct;
        current.y = yPct;
        current.radius = radius;
        current.opacity = radius > 0.5 ? 1 : 0;
        writeLensVariables();
        if (t < 1) {
          mobilePeekFrame = requestFrame(stepPeek);
        } else {
          mobilePeekActive = false;
          mobilePeekFrame = 0;
          current.radius = 0;
          current.opacity = 0;
          writeLensVariables();
        }
      };
      mobilePeekFrame = requestFrame(stepPeek);
    }, delayMs);
  };

  const writeLensVariables = () => {
    root.style.setProperty('--lens-x', `${current.x.toFixed(2)}%`);
    root.style.setProperty('--lens-y', `${current.y.toFixed(2)}%`);
    root.style.setProperty('--lens-radius', `${current.radius.toFixed(1)}px`);
    root.style.setProperty('--lens-opacity', current.opacity.toFixed(3));
  };

  const writeTitleVariables = () => {
    const vars = [
      ['--title-x', `${currentTitle.x.toFixed(2)}px`],
      ['--title-y', `${currentTitle.y.toFixed(2)}px`],
      ['--title-rotate-x', `${currentTitle.rotateX.toFixed(2)}deg`],
      ['--title-rotate-y', `${currentTitle.rotateY.toFixed(2)}deg`],
      ['--title-rotate-z', `${currentTitle.rotateZ.toFixed(2)}deg`],
      ['--title-middle-x', `${(currentTitle.x * 0.08).toFixed(2)}px`],
      ['--title-middle-y', `${(currentTitle.y * 0.08).toFixed(2)}px`],
      ['--title-middle-rotate-x', `${(currentTitle.rotateX * 0.08).toFixed(2)}deg`],
      ['--title-middle-rotate-y', `${(currentTitle.rotateY * 0.08).toFixed(2)}deg`],
      ['--title-middle-rotate-z', `${(currentTitle.rotateZ * 0.08).toFixed(2)}deg`],
      ['--title-signature-x', `${(currentTitle.x * -0.18).toFixed(2)}px`],
      ['--title-signature-y', `${(currentTitle.y * -0.18).toFixed(2)}px`],
      ['--title-signature-rotate-x', `${(currentTitle.rotateX * -0.18).toFixed(2)}deg`],
      ['--title-signature-rotate-y', `${(currentTitle.rotateY * -0.18).toFixed(2)}deg`],
      ['--title-signature-rotate-z', `${(currentTitle.rotateZ * -0.18).toFixed(2)}deg`],
    ];
    vars.forEach(([name, value]) => root.style.setProperty(name, value));
  };

  const cancelMotion = () => {
    if (frameId) cancelFrame(frameId);
    frameId = 0;
  };

  const isSettled = () => settle(current.x, target.x, 0.08)
    && settle(current.y, target.y, 0.08)
    && settle(current.radius, target.radius, 0.25)
    && settle(currentTitle.x, targetTitle.x, 0.08)
    && settle(currentTitle.y, targetTitle.y, 0.08)
    && settle(currentTitle.rotateX, targetTitle.rotateX, 0.08)
    && settle(currentTitle.rotateY, targetTitle.rotateY, 0.08)
    && settle(currentTitle.rotateZ, targetTitle.rotateZ, 0.08);

  const drawMotion = () => {
    const positionSmoothing = reducedMotion.matches ? 1 : 0.1;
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

    // Keep the black layer opaque while it shrinks. This avoids a gray veil
    // competing with the radius animation during pointer exit.
    current.opacity = target.radius > 0 || current.radius > 0.5 ? 1 : 0;
    writeLensVariables();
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
    writeLensVariables();
    writeTitleVariables();
    frameId = 0;
  };

  const scheduleMotion = () => {
    if (!frameId) frameId = requestFrame(drawMotion);
  };

  const measureFrame = () => {
    const nextRect = root.getBoundingClientRect();
    frameRect = nextRect.width && nextRect.height ? nextRect : null;
    return frameRect;
  };

  const getViewportState = () => {
    const rect = root.getBoundingClientRect();
    const topbarBottom = document.querySelector('.topbar')?.getBoundingClientRect().bottom || 0;
    return rect.bottom > topbarBottom && rect.top < window.innerHeight;
  };

  const getResponsiveRadius = (rect) => {
    const preferred = Math.min(170, Math.max(rect.width * 0.11, 115));
    const mobileLimit = rect.width <= 720 ? rect.width * 0.35 : Number.POSITIVE_INFINITY;
    const horizontalLimit = Math.max(0, rect.width / 2 - orbSafeGap);
    const verticalLimit = Math.max(0, rect.height / 2 - orbSafeGap);
    return Math.max(0, Math.min(preferred, mobileLimit, horizontalLimit, verticalLimit));
  };

  const setTitleTarget = (x, y, rect) => {
    const normalizedX = clamp((x / rect.width) * 2 - 1, -1, 1);
    const normalizedY = clamp((y / rect.height) * 2 - 1, -1, 1);
    targetTitle.x = normalizedX * 12;
    targetTitle.y = normalizedY * 9;
    targetTitle.rotateX = normalizedY * -7;
    targetTitle.rotateY = normalizedX * 10;
    targetTitle.rotateZ = normalizedX * 3.5;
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
      current.x = safePercentX;
      current.y = safePercentY;
      current.radius = 0;
      current.opacity = 1;
      currentTitle.x = 0;
      currentTitle.y = 0;
      currentTitle.rotateX = 0;
      currentTitle.rotateY = 0;
      currentTitle.rotateZ = 0;
      pointerInside = true;
    }

    // The pointer remains the target. The safe point only keeps the actual
    // circle inside the Hero so the clip path never meets an inner rectangle.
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

  // Keep the click-to-flip gesture separate from the action links inside Hero.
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
  // Keep readable back-face content from toggling the Hero when it is clicked.
  // The intentionally quiet return prompt remains the only back-face content
  // area that bubbles to the Hero toggle handler.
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
      // Wait for momentum/smooth scroll to settle at top before replaying peek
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
    // The event type is the reliable capability check. Some embedded or
    // hybrid browsers report pointer: coarse while still sending mouse events.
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

  // Mobile-only one-time subtle black-orb peek sweep so touch & mobile-viewport
  // visitors immediately discover the inverted identity and flip interaction.
  scheduleMobilePeek(550);
}
