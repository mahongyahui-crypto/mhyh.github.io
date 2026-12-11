const CHEVRON_PATHS = Object.freeze({
  right: 'M5 3L9 7L5 11',
  left: 'M9 3L5 7L9 11',
  up: 'M3 9L7 5L11 9',
  down: 'M3 5L7 9L11 5'
});

function normalizeDirection(direction) {
  return Object.prototype.hasOwnProperty.call(CHEVRON_PATHS, direction) ? direction : 'right';
}

export function chevronIcon(direction = 'right', extraClass = '') {
  const normalized = normalizeDirection(direction);
  const classes = ['ui-chevron', `ui-chevron--${normalized}`, extraClass].filter(Boolean).join(' ');
  return `<svg class="${classes}" viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${CHEVRON_PATHS[normalized]}" /></svg>`;
}

export function hydrateChevronIcons(root = document) {
  root.querySelectorAll('[data-chevron]').forEach((host) => {
    const direction = normalizeDirection(host.getAttribute('data-chevron'));
    if (host.querySelector(':scope > .ui-chevron')) return;
    host.classList.add('ui-chevron-host');
    host.insertAdjacentHTML('afterbegin', chevronIcon(direction));
  });
}
