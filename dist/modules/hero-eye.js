// Cursor-following monochrome eye inside the "O" of "HELLO, I'M YAHUI".
// Includes smooth pupil clamping (SkillHub-inspired) and a subtle natural blink.
// Respects prefers-reduced-motion and gracefully stays centered on touch devices.

const reducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const finePointer =
  typeof window !== 'undefined' &&
  window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;

const eye = document.querySelector('.hero-eye-o');

if (eye && !reducedMotion) {
  // 1. Subtle natural blink every 4.5–7.5 seconds
  let blinkTimer = 0;
  let blinkEndTimer = 0;
  const scheduleBlink = () => {
    const delay = 4500 + Math.random() * 3000;
    blinkTimer = window.setTimeout(() => {
      if (!document.hidden) {
        eye.classList.add('is-blinking');
        blinkEndTimer = window.setTimeout(() => {
          eye.classList.remove('is-blinking');
          scheduleBlink();
        }, 130);
      } else {
        scheduleBlink();
      }
    }, delay);
  };
  scheduleBlink();

  // 2. Smooth cursor-tracking pupil
  if (finePointer) {
    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let active = false;
    const maxOffset = 14.5; // SVG viewBox units (safe inside r=43 sclera minus stroke & r=17 pupil)

    const renderEye = () => {
      rafId = 0;
      if (!active) {
        eye.style.setProperty('--eye-px', '0px');
        eye.style.setProperty('--eye-py', '0px');
        return;
      }
      const rect = eye.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = pointerX - cx;
      const dy = pointerY - cy;
      const dist = Math.hypot(dx, dy);
      const ratio = Math.min(1, dist / 180);
      const angle = Math.atan2(dy, dx);
      const px = Math.cos(angle) * maxOffset * ratio;
      const py = Math.sin(angle) * maxOffset * ratio;
      eye.style.setProperty('--eye-px', `${px.toFixed(2)}px`);
      eye.style.setProperty('--eye-py', `${py.toFixed(2)}px`);
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(renderEye);
    };

    window.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        active = true;
        schedule();
      },
      { passive: true }
    );

    window.addEventListener(
      'pointerleave',
      () => {
        active = false;
        schedule();
      },
      { passive: true }
    );
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(blinkEndTimer);
      eye.classList.remove('is-blinking');
    } else {
      scheduleBlink();
    }
  });
}
