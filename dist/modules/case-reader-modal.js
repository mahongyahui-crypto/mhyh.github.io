import { DETAIL_PROJECTS } from '../data/featured-projects.js?v=20261216-v59.73';
import { chevronIcon, hydrateChevronIcons } from './chevron-icon.js?v=arrow-icons-20261130-1';

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function pad2(num) {
  return String(num).padStart(2, '0');
}

function mediaMap(project) {
  return new Map((Array.isArray(project.media) ? project.media : []).map((item) => [item.id, item]));
}

function renderFigure(media, extraClass = '') {
  if (!media?.src) return '';
  const alt = media.alt || '项目设计素材';
  const caption = media.caption || '';
  return `<figure class="cr-figure ${extraClass}">
    <button class="cr-media-trigger" type="button" data-cr-zoom data-zoom-src="${escapeHTML(media.src)}" data-zoom-alt="${escapeHTML(alt)}" data-zoom-caption="${escapeHTML(caption)}">
      <img src="${escapeHTML(media.src)}" alt="${escapeHTML(alt)}" loading="lazy" decoding="async" />
      <span class="cr-zoom-badge">点击放大</span>
    </button>
    ${caption ? `<figcaption>${escapeHTML(caption)}</figcaption>` : ''}
  </figure>`;
}

function renderCompare(media) {
  if (!media?.beforeImage || !media?.afterImage) return '';
  const caption = media.caption || '拖动滑块查看改版前后对比';
  return `<div class="cr-compare-wrap">
    <div class="project-compare" data-compare style="--compare-position: 50%;" aria-label="新旧页面拖拽对比">
      <div class="project-compare-stage" data-compare-stage>
        <div class="project-compare-layer project-compare-after">
          <img class="project-compare-image" src="${escapeHTML(media.afterImage)}" alt="改版后页面" loading="lazy" decoding="async" />
        </div>
        <div class="project-compare-layer project-compare-before">
          <img class="project-compare-image" src="${escapeHTML(media.beforeImage)}" alt="改版前页面" loading="lazy" decoding="async" />
        </div>
        <span class="project-compare-label project-compare-label--before">改版前</span>
        <span class="project-compare-label project-compare-label--after">改版后</span>
        <div class="project-compare-divider" aria-hidden="true">
          <button class="project-compare-handle" type="button" role="slider" aria-label="调整新旧页面分割位置" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="50%" data-compare-handle><span></span></button>
        </div>
      </div>
      <div class="project-compare-controls" aria-label="对比显示控制">
        <button type="button" data-compare-set="0">完整改版前</button>
        <button type="button" data-compare-set="50">恢复 50%</button>
        <button type="button" data-compare-set="100">完整改版后</button>
      </div>
    </div>
    <p class="cr-caption">${escapeHTML(caption)}</p>
  </div>`;
}

function renderInteractiveToggle(block, mediaById) {
  const states = (Array.isArray(block.states) ? block.states : [])
    .map((state) => ({ ...state, media: mediaById.get(state.mediaId) || state.media }))
    .filter((state) => state.media?.src);
  if (!states.length) return '';

  const initial = states[0];
  const tabsHtml = states.map((state, idx) => `
    <button type="button" class="cr-it-tab${idx === 0 ? ' is-active' : ''}" data-it-set="${escapeHTML(state.id)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">
      ${escapeHTML(state.label || `状态 ${idx + 1}`)}
    </button>`).join('');

  const slidesHtml = states.map((state, idx) => {
    const hs = state.hotspot;
    const tipAlignClass = hs?.tipAlign === 'left' ? ' cr-it-hotspot--tip-left' : '';
    const hotspotHtml = hs ? `
      <button type="button" class="cr-it-hotspot${tipAlignClass}" data-it-set="${escapeHTML(hs.target)}"
        style="left:${hs.left}%;top:${hs.top}%;width:${hs.width}%;height:${hs.height}%;"
        aria-label="${escapeHTML(hs.tip || '点击切换状态')}">
        <span class="cr-it-hotspot-ring" aria-hidden="true"></span>
        ${hs.tip ? `<span class="cr-it-hotspot-tip">${escapeHTML(hs.tip)}</span>` : ''}
      </button>` : '';

    return `<div class="cr-it-slide${idx === 0 ? ' is-active' : ''}" data-it-slide="${escapeHTML(state.id)}" data-it-badge="${escapeHTML(state.badge || '')}" data-it-src="${escapeHTML(state.media.src)}" data-it-alt="${escapeHTML(state.media.alt || state.label || '')}" data-it-caption="${escapeHTML(state.media.caption || state.badge || '')}"${idx === 0 ? '' : ' aria-hidden="true"'}>
      <img src="${escapeHTML(state.media.src)}" alt="${escapeHTML(state.media.alt || state.label || '交互状态演示')}" loading="lazy" decoding="async" />
      ${hotspotHtml}
    </div>`;
  }).join('');

  return `<div class="cr-it" data-interactive-toggle>
    <div class="cr-it-bar">
      <div class="cr-it-tabs" role="group" aria-label="交互状态切换">${tabsHtml}</div>
      <div class="cr-it-meta">
        ${initial.badge ? `<span class="cr-it-badge" data-it-badge-el>${escapeHTML(initial.badge)}</span>` : '<span class="cr-it-badge" data-it-badge-el hidden></span>'}
        <button type="button" class="cr-it-zoom" data-cr-zoom data-it-zoom-btn data-zoom-src="${escapeHTML(initial.media.src)}" data-zoom-alt="${escapeHTML(initial.media.alt || '')}" data-zoom-caption="${escapeHTML(initial.media.caption || initial.badge || '')}">放大</button>
      </div>
    </div>
    <div class="cr-it-stage">${slidesHtml}</div>
    ${block.hint ? `<p class="cr-it-hint">${escapeHTML(block.hint)}</p>` : ''}
  </div>`;
}

function renderBlock(block, mediaById) {
  if (!block || typeof block !== 'object') return '';
  if (block.type === 'text') {
    return `<div class="cr-text">${(block.paragraphs || []).map((p) => `<p>${escapeHTML(p)}</p>`).join('')}</div>`;
  }
  if (block.type === 'summary') {
    return `<aside class="cr-callout"><span>${escapeHTML(block.label || '核心要点')}</span><p>${escapeHTML(block.text || '')}</p></aside>`;
  }
  if (block.type === 'image') {
    return renderFigure(mediaById.get(block.mediaId) || block.media, 'cr-figure--single');
  }
  if (block.type === 'gallery') {
    const items = (block.mediaIds || []).map((id) => mediaById.get(id)).filter(Boolean);
    if (!items.length) return '';
    return `<div class="cr-gallery">${items.map((m) => renderFigure(m)).join('')}</div>${block.caption ? `<p class="cr-caption">${escapeHTML(block.caption)}</p>` : ''}`;
  }
  if (block.type === 'compare') {
    return renderCompare(mediaById.get(block.mediaId) || block.media);
  }
  if (block.type === 'interactive-toggle') {
    return renderInteractiveToggle(block, mediaById);
  }
  return '';
}

function renderProjectBody(project, index, total) {
  const hasDetail = project.detailReady !== false && Array.isArray(project.sections) && project.sections.length > 0;
  const mediaById = mediaMap(project);
  const metaRows = [
    ['我的角色', project.role],
    ['设计范围', project.scope],
    ['项目状态', project.status]
  ].filter(([, v]) => Boolean(v));

  const coverSrc = project.heroImage || project.poster?.src;
  const coverMarkup = coverSrc
    ? `<div class="cr-hero-media">${renderFigure({ src: coverSrc, alt: project.heroImageAlt || project.title, caption: project.heroCaption || '' }, 'cr-figure--hero')}</div>`
    : '';

  const tocMarkup = hasDetail
    ? `<nav class="cr-toc" aria-label="章节快速跳转">${project.sections.map((s) => `<button type="button" class="cr-toc-chip" data-cr-jump="cr-sec-${escapeHTML(s.id)}"><span>${escapeHTML(s.number)}</span>${escapeHTML(s.title)}</button>`).join('')}</nav>`
    : '';

  let chaptersMarkup = '';
  if (hasDetail) {
    const firstExtraMedia = (project.media || []).find((m) => m?.src && m.src !== project.heroImage);
    chaptersMarkup = `<div class="cr-chapters">${project.sections.map((section, sIdx) => {
      const lead = sIdx === 0 && firstExtraMedia ? renderFigure(firstExtraMedia, 'cr-figure--lead') : '';
      const blocks = (section.blocks || []).map((b) => renderBlock(b, mediaById)).join('');
      return `<section class="cr-chapter" id="cr-sec-${escapeHTML(section.id)}">
        <div class="cr-chapter-head">
          <span class="cr-chapter-num">${escapeHTML(section.number)}</span>
          <div>
            <h3>${escapeHTML(section.title)}</h3>
            ${section.description ? `<p class="cr-chapter-desc">${escapeHTML(section.description)}</p>` : ''}
          </div>
        </div>
        <div class="cr-chapter-body">${blocks}${lead}</div>
      </section>`;
    }).join('')}</div>`;
  } else {
    chaptersMarkup = `<div class="cr-coming-card">
      <span class="cr-coming-badge">CASE STUDY · 整理中</span>
      <h3>详细图文案例正在陆续整理上线</h3>
      <p>${escapeHTML(project.summary || '')}</p>
      <p class="cr-coming-note">该项目为真实工作交付经历，完整设计过程与界面细节正在脱敏整理中；如需提前了解，欢迎直接联系或在面试现场演示。</p>
      <div class="cr-coming-actions">
        <button type="button" class="cr-contact-btn" data-cr-goto-contact>联系我 / 预约展示 ${chevronIcon('right')}</button>
      </div>
    </div>`;
  }

  const prev = index > 0 ? DETAIL_PROJECTS[index - 1] : null;
  const next = index < total - 1 ? DETAIL_PROJECTS[index + 1] : null;

  return `<div class="cr-hero">
      <div class="cr-hero-copy">
        <span class="cr-eyebrow">${pad2(index + 1)} / ${escapeHTML(project.category || project.type || 'CASE STUDY')}</span>
        <h2 id="caseReaderTitle">${escapeHTML(project.title)}</h2>
        <p class="cr-subtitle">${escapeHTML(project.subtitle || project.summary || '')}</p>
        ${project.contentStatus ? `<p class="cr-boundary">${escapeHTML(project.contentStatus)}</p>` : ''}
      </div>
      ${metaRows.length ? `<dl class="cr-meta">${metaRows.map(([k, v]) => `<div><dt>${k}</dt><dd>${escapeHTML(v)}</dd></div>`).join('')}</dl>` : ''}
      ${coverMarkup}
      ${tocMarkup}
    </div>
    ${chaptersMarkup}
    <footer class="cr-footer">
      <div class="cr-footer-nav">
        ${prev ? `<button type="button" class="cr-switch-btn" data-cr-open="${escapeHTML(prev.id)}">${chevronIcon('left')}<span>上一个：${escapeHTML(prev.title)}</span></button>` : '<span></span>'}
        ${next ? `<button type="button" class="cr-switch-btn" data-cr-open="${escapeHTML(next.id)}"><span>下一个：${escapeHTML(next.title)}</span>${chevronIcon('right')}</button>` : '<span></span>'}
      </div>
      <button type="button" class="cr-close-bottom" data-cr-close>关闭并返回作品集</button>
    </footer>`;
}

function initInteractiveTogglesIn(root) {
  $$('[data-interactive-toggle]', root).forEach((widget) => {
    const slides = $$('[data-it-slide]', widget);
    const tabs = $$('.cr-it-tab[data-it-set]', widget);
    const badgeEl = $('[data-it-badge-el]', widget);
    const zoomBtn = $('[data-it-zoom-btn]', widget);
    if (!slides.length) return;

    const activate = (targetId) => {
      const nextSlide = slides.find((s) => s.dataset.itSlide === targetId);
      if (!nextSlide) return;
      slides.forEach((slide) => {
        const isActive = slide === nextSlide;
        slide.classList.toggle('is-active', isActive);
        if (isActive) slide.removeAttribute('aria-hidden');
        else slide.setAttribute('aria-hidden', 'true');
      });
      tabs.forEach((tab) => {
        const isActive = tab.dataset.itSet === targetId;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-pressed', String(isActive));
      });
      if (badgeEl) {
        const badgeText = nextSlide.dataset.itBadge || '';
        badgeEl.textContent = badgeText;
        badgeEl.hidden = !badgeText;
      }
      if (zoomBtn) {
        zoomBtn.dataset.zoomSrc = nextSlide.dataset.itSrc || '';
        zoomBtn.dataset.zoomAlt = nextSlide.dataset.itAlt || '';
        zoomBtn.dataset.zoomCaption = nextSlide.dataset.itCaption || '';
      }
    };

    widget.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-it-set]');
      if (!trigger || !widget.contains(trigger)) return;
      activate(trigger.dataset.itSet);
    });
  });
}

function initCompareIn(root) {
  $$('[data-compare]', root).forEach((compare) => {
    const stage = $('[data-compare-stage]', compare);
    const handle = $('[data-compare-handle]', compare);
    if (!stage || !handle) return;
    let position = 50;
    let dragging = false;

    const setPosition = (value) => {
      position = Math.max(0, Math.min(100, Math.round(value)));
      compare.style.setProperty('--compare-position', `${position}%`);
      handle.setAttribute('aria-valuenow', String(position));
      handle.setAttribute('aria-valuetext', `${position}%`);
    };

    const updateFromClientX = (clientX) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      setPosition(((clientX - rect.left) / rect.width) * 100);
    };

    stage.addEventListener('pointerdown', (event) => {
      dragging = true;
      stage.setPointerCapture?.(event.pointerId);
      updateFromClientX(event.clientX);
    });
    stage.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      updateFromClientX(event.clientX);
    });
    const endDrag = () => { dragging = false; };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    handle.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); setPosition(position - 5); }
      else if (event.key === 'ArrowRight') { event.preventDefault(); setPosition(position + 5); }
    });

    $$('[data-compare-set]', compare).forEach((btn) => {
      btn.addEventListener('click', () => setPosition(Number(btn.dataset.compareSet)));
    });
  });
}

let overlay = null;
let bodyEl = null;
let topTitleEl = null;
let topCounterEl = null;
let zoomEl = null;
let zoomImg = null;
let zoomCaption = null;
let previousOverflow = '';
let lastFocused = null;

function ensureModalMounted() {
  if (overlay) return;
  overlay = document.createElement('div');
  overlay.className = 'case-reader-overlay';
  overlay.id = 'caseReaderOverlay';
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="cr-backdrop" data-cr-close></div>
    <div class="cr-sheet" role="dialog" aria-modal="true" aria-labelledby="caseReaderTitle" tabindex="-1">
      <header class="cr-topbar">
        <div class="cr-topbar-left">
          <span class="cr-topbar-counter" id="crTopCounter">01 / 08</span>
          <strong class="cr-topbar-title" id="crTopTitle">项目案例</strong>
        </div>
        <button class="cr-close-btn" type="button" data-cr-close aria-label="关闭项目详情">
          <span>关闭</span><span class="cr-close-x" aria-hidden="true">×</span>
        </button>
      </header>
      <div class="cr-scroll" id="crScroll">
        <div class="cr-body" id="crBody"></div>
      </div>
    </div>
    <div class="cr-zoom-overlay" id="crZoomOverlay" hidden>
      <div class="cr-zoom-backdrop" data-cr-zoom-close></div>
      <div class="cr-zoom-stage">
        <button class="cr-zoom-close" type="button" data-cr-zoom-close aria-label="关闭大图预览">关闭 ×</button>
        <img id="crZoomImg" alt="" />
        <p id="crZoomCaption"></p>
      </div>
    </div>`;
  document.body.append(overlay);

  bodyEl = $('#crBody', overlay);
  topTitleEl = $('#crTopTitle', overlay);
  topCounterEl = $('#crTopCounter', overlay);
  zoomEl = $('#crZoomOverlay', overlay);
  zoomImg = $('#crZoomImg', overlay);
  zoomCaption = $('#crZoomCaption', overlay);

  overlay.addEventListener('click', (event) => {
    if (event.target.closest('[data-cr-zoom-close]')) {
      closeZoom();
      return;
    }
    const zoomBtn = event.target.closest('[data-cr-zoom]');
    if (zoomBtn) {
      openZoom(zoomBtn.dataset.zoomSrc, zoomBtn.dataset.zoomAlt, zoomBtn.dataset.zoomCaption);
      return;
    }
    const jumpBtn = event.target.closest('[data-cr-jump]');
    if (jumpBtn) {
      const target = $('#' + jumpBtn.dataset.crJump, overlay);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const openBtn = event.target.closest('[data-cr-open]');
    if (openBtn) {
      openCaseReader(openBtn.dataset.crOpen);
      return;
    }
    if (event.target.closest('[data-cr-goto-contact]')) {
      closeCaseReader();
      const contact = $('#contact');
      contact?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (event.target.closest('[data-cr-close]')) {
      closeCaseReader();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!overlay || overlay.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (zoomEl && !zoomEl.hidden) closeZoom();
      else closeCaseReader();
    }
  });
}

function openZoom(src, alt, caption) {
  if (!zoomEl || !zoomImg) return;
  zoomImg.src = src || '';
  zoomImg.alt = alt || '';
  if (zoomCaption) zoomCaption.textContent = caption || '';
  zoomEl.hidden = false;
}

function closeZoom() {
  if (!zoomEl) return;
  zoomEl.hidden = true;
}

export function openCaseReader(projectIdOrSlug) {
  ensureModalMounted();
  const index = DETAIL_PROJECTS.findIndex((p) => p.id === projectIdOrSlug || p.slug === projectIdOrSlug);
  const project = index >= 0 ? DETAIL_PROJECTS[index] : null;
  if (!project) return false;

  if (overlay.hidden) {
    lastFocused = document.activeElement;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('case-reader-open');
    window.__CASE_STUDIES_V59__?.pause?.(true);
  }

  topCounterEl.textContent = `${pad2(index + 1)} / ${pad2(DETAIL_PROJECTS.length)}`;
  topTitleEl.textContent = project.title;
  bodyEl.innerHTML = renderProjectBody(project, index, DETAIL_PROJECTS.length);
  hydrateChevronIcons(bodyEl);
  initCompareIn(bodyEl);
  initInteractiveTogglesIn(bodyEl);

  const scrollEl = $('#crScroll', overlay);
  if (scrollEl) scrollEl.scrollTop = 0;

  overlay.hidden = false;
  requestAnimationFrame(() => {
    overlay.classList.add('is-open');
    $('.cr-close-btn', overlay)?.focus({ preventScroll: true });
  });
  return true;
}

export function closeCaseReader() {
  if (!overlay || overlay.hidden) return;
  closeZoom();
  overlay.classList.remove('is-open');
  overlay.hidden = true;
  document.body.style.overflow = previousOverflow;
  document.documentElement.classList.remove('case-reader-open');
  window.__CASE_STUDIES_V59__?.pause?.(false);
  lastFocused?.focus?.({ preventScroll: true });
  lastFocused = null;
}

window.__OPEN_CASE_READER__ = openCaseReader;
window.__CLOSE_CASE_READER__ = closeCaseReader;
