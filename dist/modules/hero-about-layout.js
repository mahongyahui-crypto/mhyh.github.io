const stage = document.querySelector('#heroLens');
const front = stage?.querySelector('.hero-front-face');
const back = stage?.querySelector('.hero-about-face');
const title = front?.querySelector('#hero-title');

if (front && back) {
  const setBackHeight = (height) => {
    stage.style.setProperty('--hero-about-height', `${Math.ceil(height)}px`);
  };

  setBackHeight(back.offsetHeight);
  const sizeObserver = new ResizeObserver(([entry]) => {
    setBackHeight(entry.borderBoxSize?.[0]?.blockSize ?? back.offsetHeight);
  });
  sizeObserver.observe(back, { box: 'border-box' });

  // Read the flip state from the existing Hero controller.
  const syncFaces = () => {
    const aboutOpen = stage.getAttribute('aria-pressed') === 'true';
    const returningToFront = front.inert && !aboutOpen;
    const inactiveFace = aboutOpen ? front : back;
    if (inactiveFace.contains(document.activeElement)) {
      stage.focus({ preventScroll: true });
    }
    front.inert = aboutOpen;
    back.inert = !aboutOpen;

    if (returningToFront) {
      const { top } = stage.getBoundingClientRect();
      const headerBottom = Math.max(0, document.querySelector('#top').getBoundingClientRect().bottom);
      const backStillInView = top + back.offsetHeight > headerBottom && top < window.innerHeight;
      const frontTitleTop = top + (front.offsetHeight - (title?.offsetHeight ?? 0)) / 2;
      if (backStillInView && frontTitleTop < headerBottom) {
        window.scrollBy({ top: top - headerBottom - 8, behavior: 'instant' });
      }
    }
  };

  const faceObserver = new MutationObserver(syncFaces);
  faceObserver.observe(stage, { attributes: true, attributeFilter: ['aria-pressed'] });
  syncFaces();
}
