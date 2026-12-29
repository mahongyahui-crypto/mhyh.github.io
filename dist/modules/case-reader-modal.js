import { DETAIL_PROJECTS } from '../data/featured-projects.js?v=20261228-v64.0';
import { mountProjectPage } from './project-page.js?v=20261229-v66.1';

const $ = (selector, parent = document) => parent.querySelector(selector);

let overlay = null;
let unmountActive = null;
let previousOverflow = '';
let previousTitle = '';
let lastFocused = null;
let historyPushed = false;

function ensureModalMounted() {
  if (overlay) return;
  overlay = document.createElement('div');
  overlay.className = 'case-reader-overlay case-reader-page project-route-page';
  overlay.id = 'caseReaderOverlay';
  overlay.setAttribute('role', 'region');
  overlay.setAttribute('aria-label', '项目案例详情');
  overlay.hidden = true;
  document.body.append(overlay);

  document.addEventListener('keydown', (event) => {
    if (!overlay || overlay.hidden) return;
    if (event.key === 'Escape') {
      const lightbox = $('#projectLightbox', overlay);
      if (lightbox && !lightbox.hidden) return;
      event.preventDefault();
      closeCaseReader();
    }
  });

  window.addEventListener('popstate', () => {
    const match = window.location.hash.match(/^#case[\/=]([^/?#]+)/);
    if (match) {
      openCaseReader(decodeURIComponent(match[1]), { fromHistory: true });
    } else if (overlay && !overlay.hidden) {
      historyPushed = false;
      closeCaseReader({ fromHistory: true });
    }
  });
}

function navigateToHomeSection(hash) {
  closeCaseReader();
  requestAnimationFrame(() => {
    if (hash === '#contact') {
      const contactTrigger = document.querySelector('.site-shell > .topbar .nav-contact, [data-contact-open]');
      if (contactTrigger) {
        contactTrigger.click();
        return;
      }
    }
    const target = hash === '#top' ? document.body : document.querySelector(hash);
    if (hash === '#top') window.scrollTo({ top: 0, behavior: 'smooth' });
    else target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

export function openCaseReader(projectIdOrSlug, options = {}) {
  ensureModalMounted();
  const index = DETAIL_PROJECTS.findIndex((p) => p.id === projectIdOrSlug || p.slug === projectIdOrSlug);
  const project = index >= 0 ? DETAIL_PROJECTS[index] : null;
  if (!project) return false;

  const wasHidden = overlay.hidden;
  if (wasHidden) {
    lastFocused = document.activeElement;
    previousOverflow = document.body.style.overflow;
    previousTitle = document.title;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('case-reader-open');
    window.__CASE_STUDIES_V59__?.pause?.(true);
  }

  if (typeof unmountActive === 'function') {
    unmountActive();
    unmountActive = null;
  }

  overlay.dataset.activeCase = project.slug || project.id || '';
  overlay.hidden = false;
  overlay.scrollTop = 0;

  unmountActive = mountProjectPage(overlay, project.slug || project.id, {
    prefix: '',
    mode: 'overlay',
    scrollHost: overlay,
    onClose: () => closeCaseReader(),
    onOpenProject: (nextSlug) => openCaseReader(nextSlug),
    onNavigateSection: navigateToHomeSection
  });

  document.title = `${project.title} / 项目案例 · 马弘雅卉`;

  // Keep homepage carousel synced to the currently viewed project so returning feels seamless.
  window.__CASE_STUDIES_V59__?.goTo?.(index);

  if (!options.fromHistory) {
    const slug = encodeURIComponent(project.slug || project.id);
    const nextHash = `#case/${slug}`;
    if (wasHidden) {
      window.history.pushState({ caseReader: project.id }, '', `?case=${slug}${nextHash}`);
      historyPushed = true;
    } else if (window.location.hash !== nextHash) {
      window.history.replaceState({ caseReader: project.id }, '', `?case=${slug}${nextHash}`);
    }
  } else if (options.syncHash) {
    const slug = encodeURIComponent(project.slug || project.id);
    window.history.replaceState({ caseReader: project.id }, '', `?case=${slug}#case/${slug}`);
  }

  requestAnimationFrame(() => {
    overlay.classList.add('is-open');
    if (wasHidden) $('.project-back-link', overlay)?.focus({ preventScroll: true });
  });
  return true;
}

export function closeCaseReader(options = {}) {
  if (!overlay || overlay.hidden) return;
  if (typeof unmountActive === 'function') {
    unmountActive();
    unmountActive = null;
  }
  overlay.classList.remove('is-open');
  overlay.hidden = true;
  overlay.replaceChildren();
  delete overlay.dataset.activeCase;
  document.body.style.overflow = previousOverflow;
  if (previousTitle) document.title = previousTitle;
  document.documentElement.classList.remove('case-reader-open');
  window.__CASE_STUDIES_V59__?.pause?.(false);

  if (!options.fromHistory) {
    if (historyPushed && window.location.hash.startsWith('#case')) {
      historyPushed = false;
      window.history.back();
    } else if (window.location.hash.startsWith('#case')) {
      window.history.replaceState(null, '', `${window.location.pathname}#work`);
    }
  }
  lastFocused?.focus?.({ preventScroll: true });
  lastFocused = null;
}

// Auto-open if user lands directly on #case/<slug>, #case=<slug>, or query-only ?case=<slug> on homepage
if (typeof window !== 'undefined' && !document.body?.classList?.contains('project-route-page')) {
  const initialMatch = window.location.hash.match(/^#case[\/=]([^/?#]+)/);
  if (initialMatch) {
    requestAnimationFrame(() => openCaseReader(decodeURIComponent(initialMatch[1]), { fromHistory: true }));
  } else if (!window.location.hash) {
    const querySlug = new URLSearchParams(window.location.search).get('case')?.trim();
    if (querySlug) {
      requestAnimationFrame(() => openCaseReader(querySlug, { fromHistory: true, syncHash: true }));
    }
  }
}

window.__OPEN_CASE_READER__ = openCaseReader;
window.__CLOSE_CASE_READER__ = closeCaseReader;
