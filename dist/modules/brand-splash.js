/* ============================================================================
   Real-Resource-Driven Deep Obsidian Theatrical Brand Splash (v85.4)
   - Full-bleed obsidian #0B0C0E curtain + rising HARPER MA wordmark + 2px line
   - Driven by real first-screen milestones (DOM, header logo, display fonts, load)
   - Warm cache hit enters directly without forced delay (?splash=1 previews)
   - Smooth upward curtain lift (translateY(-100%)) + hard failsafe
   ============================================================================ */

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function withTimeout(promise, ms) {
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const timer = window.setTimeout(done, ms);
    Promise.resolve(promise)
      .then(() => { window.clearTimeout(timer); done(); })
      .catch(() => { window.clearTimeout(timer); done(); });
  });
}

function formatPct(value) {
  const n = Math.round(clamp(value, 0, 1) * 100);
  return n < 10 ? `0${n}` : String(n);
}

export function initBrandSplash() {
  const splash = document.getElementById('brandSplash');
  if (!splash) return;

  const pctEl = document.getElementById('brandSplashPct');
  const fillEl = document.getElementById('brandSplashFill');
  const stageEl = document.getElementById('brandSplashStage');
  const logoImg = document.querySelector('.brand-logo');

  const params = new URLSearchParams(window.location?.search || '');
  const splashParam = (params.get('splash') || '').toLowerCase();
  const forcePreview = splashParam === '1' || splashParam === 'b';

  const reducedMotion = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let dismissed = false;
  let rafId = 0;

  const removeNow = () => {
    if (dismissed) return;
    dismissed = true;
    if (rafId) window.cancelAnimationFrame(rafId);
    splash.remove();
    document.documentElement.classList.remove('is-splash-active');
  };

  if (reducedMotion || splashParam === 'off') {
    removeNow();
    return;
  }

  // Warm cache hit enters immediately without forced waiting
  const fontsApi = document.fonts;
  const logoAlreadyReady = Boolean(logoImg && logoImg.complete && logoImg.naturalWidth > 0);
  const displayFontCached = Boolean(
    fontsApi && typeof fontsApi.check === 'function'
      && fontsApi.check('700 48px MontserratDisplay')
      && fontsApi.check('700 48px AlimamaShuHeiTi')
  );
  const domComplete = document.readyState === 'complete';

  if (!forcePreview && domComplete && logoAlreadyReady && displayFontCached) {
    removeNow();
    return;
  }

  document.documentElement.classList.add('is-splash-active');

  const setVisualProgress = (p) => {
    const clamped = clamp(p, 0, 1);
    if (pctEl) pctEl.textContent = formatPct(clamped);
    if (fillEl) fillEl.style.transform = `scaleX(${clamped.toFixed(4)})`;

    if (stageEl) {
      if (clamped >= 0.99) stageEl.textContent = 'READY';
      else if (clamped >= 0.65) stageEl.textContent = 'OPTICAL INTERACTION';
      else if (clamped >= 0.3) stageEl.textContent = 'DISPLAY TYPOGRAPHY';
      else stageEl.textContent = 'LOADING ASSETS';
    }
  };

  const liftUpAndDismiss = () => {
    if (dismissed) return;
    dismissed = true;
    if (rafId) window.cancelAnimationFrame(rafId);
    setVisualProgress(1);
    splash.classList.add('is-leaving');
    document.documentElement.classList.remove('is-splash-active');
    window.setTimeout(() => splash.remove(), 720);
  };

  const handleSkip = () => liftUpAndDismiss();
  splash.addEventListener('pointerdown', handleSkip, { once: true, passive: true });
  window.addEventListener('keydown', handleSkip, { once: true, passive: true });

  const failsafeTimer = window.setTimeout(liftUpAndDismiss, 2600);

  const tasks = [
    {
      weight: 0.16,
      promise: document.readyState !== 'loading'
        ? Promise.resolve()
        : new Promise((res) => document.addEventListener('DOMContentLoaded', res, { once: true })),
    },
    {
      weight: 0.24,
      promise: logoImg
        ? (logoImg.complete
          ? (typeof logoImg.decode === 'function' ? logoImg.decode() : Promise.resolve())
          : new Promise((res) => {
            logoImg.addEventListener('load', res, { once: true });
            logoImg.addEventListener('error', res, { once: true });
          }))
        : Promise.resolve(),
    },
    {
      weight: 0.26,
      promise: fontsApi && typeof fontsApi.load === 'function'
        ? fontsApi.load('700 48px MontserratDisplay')
        : Promise.resolve(),
    },
    {
      weight: 0.22,
      promise: fontsApi && typeof fontsApi.load === 'function'
        ? fontsApi.load('700 48px AlimamaShuHeiTi')
        : Promise.resolve(),
    },
    {
      weight: 0.12,
      promise: document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((res) => window.addEventListener('load', res, { once: true })),
    },
  ];

  let realProgress = 0;
  let displayProgress = 0;
  let allDone = false;
  const previewStart = performance.now();

  const onTaskDone = (weight) => {
    realProgress = clamp(realProgress + weight, 0, 1);
  };

  Promise.all(tasks.map((t) => withTimeout(t.promise, 1500).then(() => onTaskDone(t.weight))))
    .then(() => {
      realProgress = 1;
      allDone = true;
    });

  const tick = (now) => {
    if (dismissed) return;

    const targetProgress = forcePreview
      ? Math.min(realProgress, clamp((now - previewStart) / 960, 0, 1))
      : realProgress;

    const smoothing = allDone && !forcePreview ? 0.32 : 0.2;
    displayProgress += (targetProgress - displayProgress) * smoothing;
    if (targetProgress >= 1 && 1 - displayProgress < 0.008) {
      displayProgress = 1;
    }

    setVisualProgress(displayProgress);

    if (displayProgress >= 1 && allDone) {
      window.clearTimeout(failsafeTimer);
      window.setTimeout(liftUpAndDismiss, forcePreview ? 180 : 80);
      return;
    }

    rafId = window.requestAnimationFrame(tick);
  };

  rafId = window.requestAnimationFrame(tick);
}

initBrandSplash();
