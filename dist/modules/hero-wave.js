/* ============================================================================
   Hero Per-Letter Interactive 3D Wave (v85.0)
   - Real-time pointer-driven spatial 3D wave across individual glyph slots
   - Uses invariant layout-slot geometry (never displaced glyph rects) -> zero jitter
   - Critically damped second-order spring (zeta = 1.0, bounce = 0 per better-motion)
   - Preserves overall Hero 3D tilt, Eye O tracking, liquid obsidian lens & 3D flip
   - Automatically halts rAF when settled, flipped, hidden, or scrolled out of view
   ============================================================================ */

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function initHeroWave(root = document.querySelector('#heroLens')) {
  if (!root || root.dataset.heroWaveReady === 'true') return;

  const titleEl = root.querySelector('#hero-title');
  const slots = [...(titleEl?.querySelectorAll('.hero-char-slot') || [])];
  if (!titleEl || !slots.length) return;

  root.dataset.heroWaveReady = 'true';

  const getMQ = (query) => (typeof window.matchMedia === 'function'
    ? window.matchMedia(query)
    : { matches: false, addEventListener() {}, addListener() {} });

  const reducedMotion = getMQ('(prefers-reduced-motion: reduce)');
  const finePointer = getMQ('(hover: hover) and (pointer: fine)');
  const raf = typeof window.requestAnimationFrame === 'function'
    ? window.requestAnimationFrame.bind(window)
    : (cb) => window.setTimeout(cb, 16);
  const caf = typeof window.cancelAnimationFrame === 'function'
    ? window.cancelAnimationFrame.bind(window)
    : window.clearTimeout.bind(window);

  // Build per-letter critically damped spring states
  const items = slots.map((slot, index) => ({
    index,
    slot,
    glyph: slot.querySelector('.hero-char-glyph') || slot,
    // Resting center relative to #heroLens (measured cleanly without 3D tilt jitter)
    restX: 0,
    restY: 0,
    width: 0,
    // Current & velocity for critically damped spring (x, y, z, rx, ry)
    x: 0, vx: 0, tx: 0,
    y: 0, vy: 0, ty: 0,
    z: 0, vz: 0, tz: 0,
    rx: 0, vrx: 0, trx: 0,
    ry: 0, vry: 0, try_: 0,
  }));

  let frameId = 0;
  let lastMs = 0;
  let pointerActive = false;
  let pointerLocalX = 0;
  let pointerLocalY = 0;
  let heroInView = true;
  let isFlipped = root.getAttribute('aria-pressed') === 'true';
  let rootRect = null;
  let avgSpacing = 68;
  let titleHeight = 116;
  let titleCenterY = 0;

  /**
   * Measures resting horizontal/vertical centers of each stable .hero-char-slot
   * relative to #heroLens, compensating for any active --title-x / --title-y shift
   * so pointer distance calculations are 100% invariant and jitter-free.
   */
  const measureSlots = () => {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    rootRect = rect;

    const rootStyles = window.getComputedStyle(root);
    const curTitleX = Number.parseFloat(rootStyles.getPropertyValue('--title-x')) || 0;
    const curTitleY = Number.parseFloat(rootStyles.getPropertyValue('--title-y')) || 0;

    const titleRect = titleEl.getBoundingClientRect();
    titleHeight = Math.max(48, titleRect.height);
    titleCenterY = (titleRect.top + titleRect.height * 0.5) - rect.top - curTitleY;

    items.forEach((item) => {
      const r = item.slot.getBoundingClientRect();
      item.restX = (r.left + r.width * 0.5) - rect.left - curTitleX;
      item.restY = (r.top + r.height * 0.5) - rect.top - curTitleY;
      item.width = r.width;
    });

    if (items.length > 1) {
      const totalSpan = items[items.length - 1].restX - items[0].restX;
      if (totalSpan > 40) {
        avgSpacing = totalSpan / (items.length - 1);
      }
    }
  };

  const resetTargets = () => {
    items.forEach((item) => {
      item.tx = 0;
      item.ty = 0;
      item.tz = 0;
      item.trx = 0;
      item.try_ = 0;
    });
  };

  const writeZeroImmediate = () => {
    items.forEach((item) => {
      item.x = item.vx = item.tx = 0;
      item.y = item.vy = item.ty = 0;
      item.z = item.vz = item.tz = 0;
      item.rx = item.vrx = item.trx = 0;
      item.ry = item.vry = item.try_ = 0;
      const s = item.glyph.style;
      s.setProperty('--ch-x', '0px');
      s.setProperty('--ch-y', '0px');
      s.setProperty('--ch-z', '0px');
      s.setProperty('--ch-rx', '0deg');
      s.setProperty('--ch-ry', '0deg');
    });
  };

  const updateTargetsFromPointer = () => {
    if (!pointerActive || isFlipped || reducedMotion.matches || !heroInView) {
      resetTargets();
      return;
    }

    // Neighbor influence spans ~2.5-3.5 letters cleanly so the 3D wave ripples visibly beyond the lens rim
    const sigmaX = Math.max(54, avgSpacing * 2.15);
    const sigmaY = Math.max(108, titleHeight * 1.45);
    const dyGlobal = pointerLocalY - titleCenterY;
    const verticalEnvelope = Math.exp(-(dyGlobal * dyGlobal) / (2 * sigmaY * sigmaY));

    // Scale gently on narrow viewports so mobile touch-drag stays proportional
    const isNarrow = rootRect && rootRect.width <= 680;
    const peakY = isNarrow ? 12 : 20;      // Brief spec: 16-22px desktop
    const peakZ = isNarrow ? 18 : 34;      // Brief spec: 24-38px desktop
    const peakRx = isNarrow ? 5.5 : 8;     // Brief spec: ±8°
    const peakRy = isNarrow ? 8 : 12;      // Brief spec: ±12°

    const normPitchY = clamp(-dyGlobal / (titleHeight * 0.95), -1, 1);

    items.forEach((item) => {
      const dx = pointerLocalX - item.restX;
      const horizontalWeight = Math.exp(-(dx * dx) / (2 * sigmaX * sigmaX));
      const weight = horizontalWeight * verticalEnvelope;

      if (weight < 0.008) {
        item.tx = 0;
        item.ty = 0;
        item.tz = 0;
        item.trx = 0;
        item.try_ = 0;
        return;
      }

      // Smooth directional vector u in [-1, 1] for sculpted 3D yaw ripple
      const u = clamp(dx / (avgSpacing * 2.1), -1, 1);

      // Subtle lateral breathing spread keeps elevated glyphs crisp without collisions
      item.tx = clamp(-dx * 0.045 * weight, -5.5, 5.5);
      // Wave crest lifts upward cleanly along Y while popping toward viewer along Z
      item.ty = -peakY * weight;
      item.tz = peakZ * weight;
      // 3D pitch & yaw follow pointer smoothly for tactile spatial relief
      item.trx = normPitchY * peakRx * weight;
      item.try_ = u * peakRy * weight;
    });
  };

  /**
   * Advances a single scalar channel along a critically damped spring (zeta = 1, bounce = 0).
   */
  const stepSpring = (pos, vel, target, omega, dt) => {
    const f = 1 + 2 * dt * omega;
    const oo = omega * omega;
    const hoo = dt * oo;
    const hhoo = dt * hoo;
    const detInv = 1 / (f + hhoo);
    const nextPos = (f * pos + dt * vel + hhoo * target) * detInv;
    const nextVel = (vel + hoo * (target - pos)) * detInv;
    return [nextPos, nextVel];
  };

  const stepFrame = (nowMs) => {
    const dt = lastMs ? clamp((nowMs - lastMs) / 1000, 0.006, 0.033) : 0.016;
    lastMs = nowMs;

    updateTargetsFromPointer();

    // Responsive critically damped angular frequency (faster follow while active, silky settle on exit)
    const omega = pointerActive ? 15.5 : 11.5;
    let activeMotion = false;

    items.forEach((item) => {
      [item.x, item.vx] = stepSpring(item.x, item.vx, item.tx, omega, dt);
      [item.y, item.vy] = stepSpring(item.y, item.vy, item.ty, omega, dt);
      [item.z, item.vz] = stepSpring(item.z, item.vz, item.tz, omega, dt);
      [item.rx, item.vrx] = stepSpring(item.rx, item.vrx, item.trx, omega, dt);
      [item.ry, item.vry] = stepSpring(item.ry, item.vry, item.try_, omega, dt);

      const s = item.glyph.style;
      s.setProperty('--ch-x', `${item.x.toFixed(2)}px`);
      s.setProperty('--ch-y', `${item.y.toFixed(2)}px`);
      s.setProperty('--ch-z', `${item.z.toFixed(2)}px`);
      s.setProperty('--ch-rx', `${item.rx.toFixed(2)}deg`);
      s.setProperty('--ch-ry', `${item.ry.toFixed(2)}deg`);

      const delta = Math.abs(item.x - item.tx) + Math.abs(item.y - item.ty)
        + Math.abs(item.z - item.tz) + Math.abs(item.rx - item.trx)
        + Math.abs(item.ry - item.try_) + Math.abs(item.vy) * 0.05 + Math.abs(item.vz) * 0.05;
      if (delta > 0.04) activeMotion = true;
    });

    if (pointerActive || activeMotion) {
      frameId = raf(stepFrame);
      return;
    }

    // Snap cleanly to zero once settled so resting typography is sub-pixel exact
    writeZeroImmediate();
    frameId = 0;
    lastMs = 0;
  };

  const scheduleFrame = () => {
    if (!frameId) {
      lastMs = 0;
      frameId = raf(stepFrame);
    }
  };

  const handlePointer = (event) => {
    if (reducedMotion.matches || isFlipped || !heroInView) return;
    if (event.pointerType === 'touch' && event.target.closest('a, button')) return;
    if (!rootRect) measureSlots();
    if (!rootRect) return;

    pointerLocalX = event.clientX - rootRect.left;
    pointerLocalY = event.clientY - rootRect.top;
    pointerActive = true;
    scheduleFrame();
  };

  const handleLeave = () => {
    pointerActive = false;
    resetTargets();
    scheduleFrame();
  };

  root.addEventListener('pointerenter', (e) => {
    measureSlots();
    handlePointer(e);
  }, { passive: true });
  root.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') {
      measureSlots();
      handlePointer(e);
    }
  }, { passive: true });
  root.addEventListener('pointermove', handlePointer, { passive: true });
  root.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'touch') handleLeave();
  }, { passive: true });
  root.addEventListener('pointerleave', handleLeave, { passive: true });
  root.addEventListener('pointercancel', handleLeave, { passive: true });

  // Sync cleanly with Hero 3D flip state
  const flipObserver = new MutationObserver(() => {
    isFlipped = root.getAttribute('aria-pressed') === 'true';
    if (isFlipped) {
      pointerActive = false;
      if (frameId) {
        caf(frameId);
        frameId = 0;
      }
      writeZeroImmediate();
    } else {
      window.setTimeout(measureSlots, 80);
    }
  });
  flipObserver.observe(root, { attributes: true, attributeFilter: ['aria-pressed'] });

  // Stop unnecessary animation computation when scrolled out of viewport
  if (typeof window.IntersectionObserver === 'function') {
    const io = new IntersectionObserver(([entry]) => {
      heroInView = entry.isIntersecting;
      if (!heroInView) {
        pointerActive = false;
        resetTargets();
        if (frameId) {
          caf(frameId);
          frameId = 0;
        }
        writeZeroImmediate();
      } else {
        measureSlots();
      }
    }, { threshold: 0.15 });
    io.observe(root);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pointerActive = false;
      if (frameId) {
        caf(frameId);
        frameId = 0;
      }
      writeZeroImmediate();
    }
  }, { passive: true });

  const handleResize = () => {
    rootRect = null;
    if (!isFlipped && heroInView) measureSlots();
  };
  window.addEventListener('resize', handleResize, { passive: true });

  const onReducedMotionChange = () => {
    if (reducedMotion.matches) {
      pointerActive = false;
      if (frameId) {
        caf(frameId);
        frameId = 0;
      }
      writeZeroImmediate();
    }
  };
  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', onReducedMotionChange);
  } else {
    reducedMotion.addListener?.(onReducedMotionChange);
  }

  // Re-measure once web fonts finish loading so Montserrat-Bold glyph centers are exact
  measureSlots();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!isFlipped && heroInView) measureSlots();
    }).catch(() => {});
  }

  // Mark finePointer usage for lint clarity
  void finePointer;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => initHeroWave(), { once: true });
} else {
  initHeroWave();
}
