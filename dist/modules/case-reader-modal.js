import { DETAIL_PROJECTS, projectPath } from '../data/featured-projects.js?v=20261230-v72.0';
import { chevronIcon, hydrateChevronIcons } from './chevron-icon.js?v=arrow-icons-20261130-1';

const NAV_PROJECTS = DETAIL_PROJECTS.filter((p) => p.detailReady !== false);
import { renderWanjiDesignSystem } from './wanji-ds-renderer.js?v=20261230-v70.9';
import { renderXftVisual } from './xiaofating-renderer.js?v=20261230-v70.4';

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

function resolveAsset(src, prefix = '') {
  if (!src) return '';
  if (/^(?:https?:|data:|blob:|\/|#)/.test(src)) return src;
  return `${prefix}${String(src).replace(/^\.\//, '')}`;
}

function renderFigure(media, extraClass = '', hideCaption = false, prefix = '') {
  if (!media?.src) return '';
  const resolved = resolveAsset(media.src, prefix);
  const alt = media.alt || '项目设计素材';
  const caption = hideCaption ? '' : (media.caption || '');
  const fullCaption = caption || alt;
  return `<figure class="cr-figure ${extraClass}">
    <div class="cr-stage">
      <div class="cr-media-frame">
        <button class="cr-media-trigger" type="button" data-lightbox-trigger data-lightbox-src="${escapeHTML(resolved)}" data-lightbox-alt="${escapeHTML(alt)}" data-lightbox-caption="${escapeHTML(fullCaption)}" aria-label="点击查看大图：${escapeHTML(alt)}">
          <img src="${escapeHTML(resolved)}" alt="${escapeHTML(alt)}" loading="eager" decoding="async" />
        </button>
      </div>
    </div>
    ${caption ? `<figcaption>${escapeHTML(caption)}</figcaption>` : ''}
  </figure>`;
}

function renderCompare(media, prefix = '') {
  if (!media?.beforeImage || !media?.afterImage) return '';
  const beforeLabel = media.beforeLabel || '改版前';
  const afterLabel = media.afterLabel || '改版后';
  return `<div class="cr-stage cr-stage--compare">
    <div class="project-compare" data-compare style="--compare-position: 50%;" aria-label="新旧页面拖拽对比">
      <div class="project-compare-stage" data-compare-stage>
        <div class="project-compare-layer project-compare-after">
          <img class="project-compare-image" src="${escapeHTML(resolveAsset(media.afterImage, prefix))}" alt="${escapeHTML(afterLabel)}" loading="lazy" decoding="async" />
        </div>
        <div class="project-compare-layer project-compare-before">
          <img class="project-compare-image" src="${escapeHTML(resolveAsset(media.beforeImage, prefix))}" alt="${escapeHTML(beforeLabel)}" loading="lazy" decoding="async" />
        </div>
        <span class="project-compare-label project-compare-label--before">${escapeHTML(beforeLabel)}</span>
        <span class="project-compare-label project-compare-label--after">${escapeHTML(afterLabel)}</span>
        <div class="project-compare-divider" aria-hidden="true">
          <button class="project-compare-handle" type="button" role="slider" aria-label="调整新旧页面分割位置" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="50%" data-compare-handle><span></span></button>
        </div>
      </div>
      <div class="project-compare-controls" aria-label="对比显示控制">
        <button type="button" data-compare-set="100">完整改版前</button>
        <button type="button" data-compare-set="50">居中 50%</button>
        <button type="button" data-compare-set="0">完整改版后</button>
      </div>
    </div>
  </div>`;
}

function renderCards(block) {
  const items = Array.isArray(block.items) ? block.items : [];
  if (!items.length) return '';
  const cols = block.columns === 3 || items.length === 3 ? 3 : 2;
  return `<div class="cr-cards cr-cards--${cols}">${items.map((item) => `
    <article class="cr-card">
      ${item.tag ? `<span class="cr-card-tag">${escapeHTML(item.tag)}</span>` : ''}
      <h4>${escapeHTML(item.title || '')}</h4>
      <p>${escapeHTML(item.text || '')}</p>
    </article>`).join('')}</div>`;
}

function renderInteractiveToggle(block, mediaById, prefix = '') {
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
    const resolvedSrc = resolveAsset(state.media.src, prefix);
    const hotspotHtml = hs ? `
      <button type="button" class="cr-it-hotspot${tipAlignClass}" data-it-set="${escapeHTML(hs.target)}"
        style="left:${hs.left}%;top:${hs.top}%;width:${hs.width}%;height:${hs.height}%;"
        aria-label="${escapeHTML(hs.tip || '点击切换状态')}">
        <span class="cr-it-hotspot-ring" aria-hidden="true"></span>
        ${hs.tip ? `<span class="cr-it-hotspot-tip">${escapeHTML(hs.tip)}</span>` : ''}
      </button>` : '';

    return `<div class="cr-it-slide${idx === 0 ? ' is-active' : ''}" data-it-slide="${escapeHTML(state.id)}" data-it-badge="${escapeHTML(state.badge || '')}" data-it-src="${escapeHTML(resolvedSrc)}" data-it-alt="${escapeHTML(state.media.alt || state.label || '')}" data-it-caption="${escapeHTML(state.media.caption || state.badge || '')}"${idx === 0 ? '' : ' aria-hidden="true"'}>
      <img src="${escapeHTML(resolvedSrc)}" alt="${escapeHTML(state.media.alt || state.label || '交互状态演示')}" loading="eager" decoding="async" />
      ${hotspotHtml}
    </div>`;
  }).join('');

  return `<div class="cr-stage cr-stage--interactive">
    <div class="cr-it" data-interactive-toggle>
      <div class="cr-it-bar">
        <div class="cr-it-tabs" role="group" aria-label="交互状态切换">${tabsHtml}</div>
        <div class="cr-it-meta">
          ${initial.badge ? `<span class="cr-it-badge" data-it-badge-el>${escapeHTML(initial.badge)}</span>` : '<span class="cr-it-badge" data-it-badge-el hidden></span>'}
        </div>
      </div>
      <div class="cr-it-stage">${slidesHtml}</div>
      ${block.hint ? `<p class="cr-it-hint">${escapeHTML(block.hint)}</p>` : ''}
    </div>
  </div>`;
}

function renderDecisionStack(block, mediaById, prefix = '') {
  const items = Array.isArray(block.items) ? block.items : [];
  if (!items.length) return '';
  return `<div class="cr-decision-stack">${items.map((item, idx) => {
    const media = mediaById.get(item.mediaId) || item.media;
    const figureHtml = media?.src ? renderFigure(media, 'cr-figure--single cr-decision-figure', true, prefix) : '';
    return `<article class="cr-decision-item">
      <div class="cr-decision-head">
        <div class="cr-decision-title">
          <span class="cr-decision-num">${escapeHTML(item.step || pad2(idx + 1))}</span>
          <h4>${escapeHTML(item.title || '')}</h4>
          ${item.badge ? `<span class="cr-decision-badge">${escapeHTML(item.badge)}</span>` : ''}
        </div>
        <dl class="cr-decision-qa">
          ${item.problem ? `<div><dt>问题</dt><dd>${escapeHTML(item.problem)}</dd></div>` : ''}
          ${item.solution ? `<div><dt>方案</dt><dd>${escapeHTML(item.solution)}</dd></div>` : ''}
        </dl>
      </div>
      ${figureHtml}
    </article>`;
  }).join('')}</div>`;
}

function renderBlock(block, mediaById, prefix = '') {
  if (!block || typeof block !== 'object') return '';
  if (block.type === 'decision-stack') {
    return renderDecisionStack(block, mediaById, prefix);
  }
  if (block.type === 'design-system-showcase' && block.id === 'wanji-miniprogram-ds') {
    return renderWanjiDesignSystem({ prefix, mode: 'modal' });
  }
  if (block.type === 'custom-visual' && block.id) {
    return renderXftVisual(block.id, { prefix });
  }
  if (block.type === 'text') {
    return `<div class="cr-text">${(block.paragraphs || []).map((p) => `<p>${escapeHTML(p)}</p>`).join('')}</div>`;
  }
  if (block.type === 'cards') {
    return renderCards(block);
  }
  if (block.type === 'flow') {
    const steps = Array.isArray(block.steps) ? block.steps : [];
    if (!steps.length) return '';
    return `<ol class="cr-flow">${steps.map((step, idx) => `
      <li>
        <span class="cr-flow-step">${escapeHTML(step.step || pad2(idx + 1))}</span>
        <strong>${escapeHTML(step.title || '')}</strong>
        ${step.text ? `<p>${escapeHTML(step.text)}</p>` : ''}
      </li>`).join('')}</ol>`;
  }
  if (block.type === 'evidence') {
    const items = Array.isArray(block.items) ? block.items : [];
    if (!items.length) return '';
    return `<div class="cr-evidence-grid">${items.map((item) => `
      <div class="cr-evidence-card">
        <div class="cr-evidence-head">
          <strong>${escapeHTML(item.title || '')}</strong>
          ${item.tag ? `<span>${escapeHTML(item.tag)}</span>` : ''}
        </div>
        <pre class="cr-evidence-code"><code>${escapeHTML(item.code || '')}</code></pre>
      </div>`).join('')}</div>`;
  }
  if (block.type === 'summary') {
    return `<aside class="cr-callout"><span>${escapeHTML(block.label || '核心要点')}</span><p>${escapeHTML(block.text || '')}</p></aside>`;
  }
  if (block.type === 'image') {
    return renderFigure(mediaById.get(block.mediaId) || block.media, 'cr-figure--single', block.hideCaption === true, prefix);
  }
  if (block.type === 'gallery') {
    const items = (block.mediaIds || []).map((id) => mediaById.get(id)).filter(Boolean);
    if (!items.length) return '';
    return `<div class="cr-gallery">${items.map((m) => renderFigure(m, '', block.hideCaption === true, prefix)).join('')}</div>${block.caption ? `<p class="cr-caption">${escapeHTML(block.caption)}</p>` : ''}`;
  }
  if (block.type === 'related' && block.slug) {
    return `<div class="cr-related-wrap">
      <button type="button" class="cr-related-btn" data-cr-open="${escapeHTML(block.slug)}">
        <span>${escapeHTML(block.label || '关联项目')}</span>
        ${chevronIcon('right')}
      </button>
    </div>`;
  }
  if (block.type === 'metrics' && Array.isArray(block.items)) {
    const colsClass = block.items.length === 2 ? ' cr-metrics--2' : '';
    return `<div class="cr-metrics${colsClass}">${block.items
      .map(
        (item) => `<div class="cr-metric">
          <strong class="cr-metric-val">${escapeHTML(item.value || '')}</strong>
          <span class="cr-metric-label">${escapeHTML(item.label || '')}</span>
          ${item.note ? `<small class="cr-metric-note">${escapeHTML(item.note)}</small>` : ''}
        </div>`
      )
      .join('')}</div>`;
  }
  if (block.type === 'compare') {
    return renderCompare(mediaById.get(block.mediaId) || block.media, prefix);
  }
  if (block.type === 'interactive-toggle') {
    return renderInteractiveToggle(block, mediaById, prefix);
  }
  if (block.type === 'embed' && block.src) {
    const title = block.title || '高保真可交互原型';
    const note = block.note || '';
    const resolvedEmbedSrc = resolveAsset(block.src, prefix);
    if (block.mode === 'launch') {
      const chips = Array.isArray(block.chips) ? block.chips : [];
      const preview = resolveAsset(block.previewImage || '', prefix);
      return `<div class="cr-stage cr-stage--launch">
        <a class="cr-launch-card${preview ? ' cr-launch-card--split' : ''}" href="${escapeHTML(resolvedEmbedSrc)}" target="_blank" rel="noopener">
          <div class="cr-launch-copy">
            <span class="cr-launch-eyebrow">${escapeHTML(block.eyebrow || 'INTERACTIVE PROTOTYPE · DESKTOP FULL VIEW')}</span>
            <h4>${escapeHTML(title)}</h4>
            ${note ? `<p>${escapeHTML(note)}</p>` : ''}
            ${chips.length ? `<div class="cr-launch-chips">${chips.map((c) => `<span>${escapeHTML(c)}</span>`).join('')}</div>` : ''}
            <span class="cr-launch-cta">
              <span>${escapeHTML(block.ctaLabel || '全屏体验交互原型')}</span>
              ${chevronIcon('right')}
            </span>
          </div>
          ${preview ? `<div class="cr-launch-preview" aria-hidden="true">
            <div class="cr-launch-window">
              <div class="cr-launch-dots"><span></span><span></span><span></span></div>
              <img src="${escapeHTML(preview)}" alt="" loading="eager" decoding="async" />
            </div>
          </div>` : ''}
        </a>
      </div>`;
    }
    const height = Number(block.height) || 740;
    return `<div class="cr-stage cr-stage--embed">
      <div class="cr-embed-bar">
        <div class="cr-embed-dots" aria-hidden="true"><span></span><span></span><span></span></div>
        <span class="cr-embed-title">${escapeHTML(title)}</span>
        ${note ? `<span class="cr-embed-note">${escapeHTML(note)}</span>` : ''}
        <a class="cr-embed-open" href="${escapeHTML(resolvedEmbedSrc)}" target="_blank" rel="noopener"><span>新窗口全屏体验</span>${chevronIcon('right')}</a>
      </div>
      <div class="cr-embed-frame" style="height:${height}px">
        <iframe src="${escapeHTML(resolvedEmbedSrc)}" title="${escapeHTML(title)}" loading="lazy" allowfullscreen></iframe>
      </div>
    </div>`;
  }
  return '';
}

function renderProjectBody(project, index, total, options = {}) {
  const { prefix = '', headingTag = 'h2' } = options;
  const hasDetail = project.detailReady !== false && Array.isArray(project.sections) && project.sections.length > 0;
  const mediaById = mediaMap(project);
  const metaRows = [
    ['我的角色', project.role],
    ['设计范围', project.scope],
    ['项目周期', project.period],
    ['实现方式', project.implementation],
    ['项目状态', project.status]
  ].filter(([, v]) => Boolean(v));

  const coverSrc = project.heroImage || project.poster?.src;
  const coverMarkup = coverSrc
    ? `<div class="cr-hero-media">${renderFigure({ src: coverSrc, alt: project.heroImageAlt || project.title, caption: project.heroCaption || '' }, 'cr-figure--hero', false, prefix)}</div>`
    : '';
  const heroActionMarkup = project.heroAction?.href
    ? `<div class="cr-hero-action">
        ${project.heroAction.note ? `<span class="cr-hero-action-note">${escapeHTML(project.heroAction.note)}</span>` : ''}
        <a class="cr-hero-action-btn" href="${escapeHTML(resolveAsset(project.heroAction.href, prefix))}" target="_blank" rel="noopener">
          <span>${escapeHTML(project.heroAction.label || '体验交互原型')}</span>
          ${chevronIcon('right')}
        </a>
      </div>`
    : '';

  let chaptersMarkup = '';
  if (hasDetail) {
    const firstExtraMedia = project.explicitMedia ? null : (project.media || []).find((m) => m?.src && m.src !== project.heroImage);
    chaptersMarkup = `<div class="cr-chapters">${project.sections.map((section, sIdx) => {
      const lead = sIdx === 0 && firstExtraMedia ? renderFigure(firstExtraMedia, 'cr-figure--lead', false, prefix) : '';
      const blocks = (section.blocks || []).map((b) => renderBlock(b, mediaById, prefix)).join('');
      return `<section class="cr-chapter" id="cr-sec-${escapeHTML(section.id)}">
        <div class="cr-chapter-head">
          <div class="cr-chapter-title-col">
            <span class="cr-chapter-num">${escapeHTML(section.number)}</span>
            <h3>${escapeHTML(section.title)}</h3>
          </div>
          ${section.description ? `<p class="cr-chapter-desc">${escapeHTML(section.description)}</p>` : ''}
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

  const prev = index > 0 ? NAV_PROJECTS[index - 1] : null;
  const next = index >= 0 && index < total - 1 ? NAV_PROJECTS[index + 1] : null;

  const heroMetricsMarkup = Array.isArray(project.heroMetrics) && project.heroMetrics.length
    ? `<div class="cr-metrics cr-hero-metrics">${project.heroMetrics
        .map(
          (item) => `<div class="cr-metric">
            <strong class="cr-metric-val">${escapeHTML(item.value || '')}</strong>
            <span class="cr-metric-label">${escapeHTML(item.label || '')}</span>
            ${item.note ? `<small class="cr-metric-note">${escapeHTML(item.note)}</small>` : ''}
          </div>`
        )
        .join('')}</div>`
    : '';

  return `<div class="cr-hero">
      <div class="cr-hero-copy">
        <span class="cr-eyebrow">${pad2(index + 1)} / ${escapeHTML(project.category || project.type || 'CASE STUDY')}</span>
        <${headingTag} id="caseReaderTitle">${escapeHTML(project.title)}</${headingTag}>
        <p class="cr-subtitle">${escapeHTML(project.subtitle || project.summary || '')}</p>
        ${project.contentStatus ? `<p class="cr-boundary">${escapeHTML(project.contentStatus)}</p>` : ''}
      </div>
      ${heroMetricsMarkup}
      ${metaRows.length ? `<dl class="cr-meta${metaRows.length > 3 ? ' cr-meta--five' : ''}">${metaRows.map(([k, v]) => `<div><dt>${k}</dt><dd>${escapeHTML(v)}</dd></div>`).join('')}</dl>` : ''}
      ${coverMarkup}
      ${heroActionMarkup}
    </div>
    ${chaptersMarkup}
    <footer class="cr-footer">
      <div class="cr-footer-nav">
        ${prev ? `<button type="button" class="cr-switch-btn" data-cr-open="${escapeHTML(prev.slug || prev.id)}">${chevronIcon('left')}<span>上一个：${escapeHTML(prev.title)}</span></button>` : '<span></span>'}
        ${next ? `<button type="button" class="cr-switch-btn" data-cr-open="${escapeHTML(next.slug || next.id)}"><span>下一个：${escapeHTML(next.title)}</span>${chevronIcon('right')}</button>` : '<span></span>'}
      </div>
      <button type="button" class="cr-close-bottom" data-cr-close>${chevronIcon('left')} 返回作品集</button>
    </footer>`;
}

function initInteractiveTogglesIn(root) {
  $$('[data-interactive-toggle]', root).forEach((widget) => {
    const slides = $$('[data-it-slide]', widget);
    const tabs = $$('.cr-it-tab[data-it-set]', widget);
    const badgeEl = $('[data-it-badge-el]', widget);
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
    };

    widget.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-it-set]');
      if (!trigger || !widget.contains(trigger)) return;
      activate(trigger.dataset.itSet);
    });
  });
}

function renderLightboxMarkup() {
  return `<div class="project-lightbox" id="projectLightbox" hidden aria-hidden="true">
    <div class="project-lightbox-backdrop" data-lightbox-backdrop aria-hidden="true"></div>
    <div class="project-lightbox-dialog" role="dialog" aria-modal="true" aria-labelledby="projectLightboxTitle" tabindex="-1">
      <div class="project-lightbox-toolbar">
        <strong id="projectLightboxTitle">图片查看</strong>
        <div class="project-lightbox-actions">
          <button type="button" data-lightbox-zoom-out aria-label="缩小">缩小</button>
          <button type="button" data-lightbox-fit aria-label="恢复适屏">适屏</button>
          <button type="button" data-lightbox-zoom-in aria-label="放大">放大</button>
          <button type="button" data-lightbox-close aria-label="关闭图片查看器">关闭</button>
        </div>
      </div>
      <div class="project-lightbox-stage" data-lightbox-stage>
        <img class="project-lightbox-image" data-lightbox-image alt="" draggable="false" />
        <p class="project-lightbox-error" data-lightbox-error hidden>图片暂时无法加载，请稍后检查素材路径。</p>
      </div>
      <p class="project-lightbox-caption" data-lightbox-caption></p>
      <span class="project-lightbox-zoom-status" data-lightbox-zoom-status aria-live="polite">100%</span>
    </div>
  </div>`;
}

function initReaderLightbox(container) {
  let lightbox = $('#projectLightbox', container);
  if (!lightbox) {
    container.insertAdjacentHTML('beforeend', renderLightboxMarkup());
    lightbox = $('#projectLightbox', container);
  }
  if (!lightbox || lightbox.dataset.bound === '1') return;
  lightbox.dataset.bound = '1';
  const backdrop = $('[data-lightbox-backdrop]', lightbox);
  const dialog = $('.project-lightbox-dialog', lightbox);
  const stage = $('[data-lightbox-stage]', lightbox);
  const image = $('[data-lightbox-image]', lightbox);
  const caption = $('.project-lightbox-caption[data-lightbox-caption]', lightbox);
  const error = $('[data-lightbox-error]', lightbox);
  const zoomStatus = $('[data-lightbox-zoom-status]', lightbox);
  if (!stage || !image) return;

  let activeTrigger = null;
  let scale = 1;
  let lastClosedAt = 0;
  const applyZoom = () => {
    image.style.transform = `scale(${scale})`;
    if (zoomStatus) zoomStatus.textContent = `${Math.round(scale * 100)}%`;
  };
  const close = (event) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (lightbox.hidden) return;
    lastClosedAt = Date.now();
    lightbox.hidden = true;
    lightbox.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('project-lightbox-open');
    const triggerToRestore = activeTrigger;
    activeTrigger = null;
    if (triggerToRestore && typeof triggerToRestore.focus === 'function') {
      requestAnimationFrame(() => triggerToRestore.focus({ preventScroll: true }));
    }
  };
  const open = (triggerEl, imgEl) => {
    if (Date.now() - lastClosedAt < 350) return;
    const src = triggerEl?.dataset?.lightboxSrc || imgEl?.getAttribute('src') || imgEl?.currentSrc || '';
    if (!src) return;
    activeTrigger = triggerEl || imgEl || null;
    image.hidden = false;
    if (error) error.hidden = true;
    image.src = src;
    image.alt = triggerEl?.dataset?.lightboxAlt || imgEl?.alt || '项目设计素材';
    const figCap = triggerEl?.dataset?.lightboxCaption
      || (triggerEl || imgEl)?.closest('figure')?.querySelector('figcaption')?.textContent?.trim()
      || image.alt;
    if (caption) caption.textContent = figCap;
    scale = 1;
    applyZoom();
    document.documentElement.classList.add('project-lightbox-open');
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    dialog?.focus({ preventScroll: true });
  };

  container.addEventListener('click', (event) => {
    if (event.target.closest('#projectLightbox')) return;
    const triggerEl = event.target.closest('[data-lightbox-trigger]');
    if (triggerEl && container.contains(triggerEl)) {
      open(triggerEl, triggerEl.querySelector('img'));
      return;
    }
    const imgEl = event.target.closest('.cr-media-frame img');
    if (imgEl && container.contains(imgEl)) {
      open(imgEl.closest('[data-lightbox-trigger]'), imgEl);
    }
  });

  lightbox.addEventListener('click', (event) => {
    const target = event.target;
    if (!target) return;
    if (target.closest('[data-lightbox-close]')) {
      close(event);
      return;
    }
    if (target.closest('[data-lightbox-zoom-in]')) {
      event.stopPropagation();
      scale = Math.min(4, +(scale + 0.25).toFixed(2));
      applyZoom();
      return;
    }
    if (target.closest('[data-lightbox-zoom-out]')) {
      event.stopPropagation();
      scale = Math.max(1, +(scale - 0.25).toFixed(2));
      applyZoom();
      return;
    }
    if (target.closest('[data-lightbox-fit]')) {
      event.stopPropagation();
      scale = 1;
      applyZoom();
      return;
    }
    if (
      target === lightbox
      || target === backdrop
      || target.closest('[data-lightbox-backdrop]')
      || target === stage
      || target === dialog
    ) {
      close(event);
    }
  });

  image.addEventListener('dblclick', (event) => {
    event.preventDefault();
    event.stopPropagation();
    scale = scale > 1.05 ? 1 : 2;
    applyZoom();
  });
  image.addEventListener('error', () => { image.hidden = true; if (error) error.hidden = false; });
  document.addEventListener('keydown', (event) => {
    if (!lightbox.hidden && event.key === 'Escape') {
      close(event);
    }
  }, true);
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
let topPrevBtn = null;
let topNextBtn = null;
let previousOverflow = '';
let lastFocused = null;
let historyPushed = false;

function ensureModalMounted() {
  if (overlay) return;
  overlay = document.createElement('div');
  overlay.className = 'case-reader-overlay case-reader-page';
  overlay.id = 'caseReaderOverlay';
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="cr-sheet" role="region" aria-labelledby="caseReaderTitle" tabindex="-1">
      <header class="cr-topbar">
        <div class="cr-topbar-inner">
          <button class="cr-back-btn" type="button" data-cr-close aria-label="返回作品集">
            ${chevronIcon('left')}<span>返回作品集</span>
          </button>
          <div class="cr-topbar-center">
            <span class="cr-topbar-counter" id="crTopCounter">01 / 08</span>
            <strong class="cr-topbar-title" id="crTopTitle">项目案例</strong>
          </div>
          <div class="cr-topbar-pager">
            <button class="cr-pager-btn" id="crTopPrev" type="button" aria-label="上一个项目">${chevronIcon('left')}<span>上一个</span></button>
            <button class="cr-pager-btn" id="crTopNext" type="button" aria-label="下一个项目"><span>下一个</span>${chevronIcon('right')}</button>
          </div>
        </div>
      </header>
      <div class="cr-scroll" id="crScroll">
        <div class="cr-body" id="crBody"></div>
      </div>
    </div>`;
  document.body.append(overlay);
  hydrateChevronIcons(overlay);

  bodyEl = $('#crBody', overlay);
  topTitleEl = $('#crTopTitle', overlay);
  topCounterEl = $('#crTopCounter', overlay);
  topPrevBtn = $('#crTopPrev', overlay);
  topNextBtn = $('#crTopNext', overlay);

  overlay.addEventListener('click', (event) => {
    const jumpBtn = event.target.closest('[data-cr-jump]');
    if (jumpBtn) {
      const target = $('#' + jumpBtn.dataset.crJump, overlay);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const openBtn = event.target.closest('[data-cr-open]');
    if (openBtn && !openBtn.disabled) {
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
    const lb = $('#projectLightbox', overlay);
    if (lb && !lb.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeCaseReader();
    }
  });
  initReaderLightbox(overlay);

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

export function openCaseReader(projectIdOrSlug, options = {}) {
  ensureModalMounted();
  const navIndex = NAV_PROJECTS.findIndex((p) => p.id === projectIdOrSlug || p.slug === projectIdOrSlug);
  const project = navIndex >= 0
    ? NAV_PROJECTS[navIndex]
    : DETAIL_PROJECTS.find((p) => p.id === projectIdOrSlug || p.slug === projectIdOrSlug);
  if (!project) return false;
  const index = navIndex >= 0 ? navIndex : 0;
  const totalCount = NAV_PROJECTS.length;
  overlay.dataset.activeCase = project.slug || project.id || '';

  const wasHidden = overlay.hidden;
  if (wasHidden) {
    lastFocused = document.activeElement;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('case-reader-open');
    window.__CASE_STUDIES_V59__?.pause?.(true);
  }

  const prev = navIndex > 0 ? NAV_PROJECTS[navIndex - 1] : null;
  const next = navIndex >= 0 && navIndex < totalCount - 1 ? NAV_PROJECTS[navIndex + 1] : null;

  topCounterEl.textContent = `${pad2(index + 1)} / ${pad2(totalCount)}`;
  topTitleEl.textContent = project.title;
  if (topPrevBtn) {
    topPrevBtn.disabled = !prev;
    if (prev) topPrevBtn.dataset.crOpen = prev.id;
    else delete topPrevBtn.dataset.crOpen;
  }
  if (topNextBtn) {
    topNextBtn.disabled = !next;
    if (next) topNextBtn.dataset.crOpen = next.id;
    else delete topNextBtn.dataset.crOpen;
  }

  const fullCase = false;
  bodyEl.hidden = fullCase;
  const reader = bodyEl.parentElement;
  reader.querySelector('[data-store-case]')?.remove();
  if (fullCase) {
    bodyEl.replaceChildren();
    const frame = document.createElement('iframe');
    frame.dataset.storeCase = '';
    frame.title = project.title;
    frame.allowFullscreen = true;
    frame.style.cssText = 'display:block;width:100%;height:100%;border:0;background:white';
    frame.src = new URL('../assets/cases/wanji-app/case.html?v=20261224-v60.18', import.meta.url).href;
    reader.append(frame);
  } else {
    bodyEl.innerHTML = renderProjectBody(project, index, totalCount);
  }
  hydrateChevronIcons(bodyEl);
  initCompareIn(bodyEl);
  initInteractiveTogglesIn(bodyEl);

  const scrollEl = $('#crScroll', overlay);
  if (scrollEl) scrollEl.scrollTop = 0;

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

  overlay.hidden = false;
  requestAnimationFrame(() => {
    overlay.classList.add('is-open');
    if (wasHidden) $('.cr-sheet', overlay)?.focus({ preventScroll: true });
  });
  return true;
}

export function closeCaseReader(options = {}) {
  if (!overlay || overlay.hidden) return;
  overlay.classList.remove('is-open');
  overlay.hidden = true;
  delete overlay.dataset.activeCase;
  overlay.querySelector('[data-store-case]')?.remove();
  document.body.style.overflow = previousOverflow;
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

export function mountStandaloneCaseReader(root, slug, options = {}) {
  const { prefix = '../../' } = options;
  if (!root) return false;
  const navIndex = NAV_PROJECTS.findIndex((p) => p.slug === slug || p.id === slug);
  const project = navIndex >= 0
    ? NAV_PROJECTS[navIndex]
    : DETAIL_PROJECTS.find((p) => p.slug === slug || p.id === slug);
  const index = navIndex >= 0 ? navIndex : 0;
  const totalCount = NAV_PROJECTS.length;

  if (!project) {
    document.title = '未找到项目案例 / 马弘雅卉';
    root.innerHTML = `<div class="case-reader-overlay case-reader-page is-open is-standalone">
      <div class="cr-sheet" role="region" aria-label="未找到项目案例">
        <header class="cr-topbar">
          <div class="cr-topbar-inner">
            <a class="cr-back-btn" href="${escapeHTML(prefix)}#work" style="text-decoration:none;">${chevronIcon('left')}<span>返回作品集</span></a>
            <div class="cr-topbar-center"><strong class="cr-topbar-title">未找到项目案例</strong></div>
            <div class="cr-topbar-pager"></div>
          </div>
        </header>
        <div class="cr-scroll"><div class="cr-body">
          <div class="cr-coming-card">
            <span class="cr-coming-badge">CASE STUDY · 404</span>
            <h3>未找到对应的项目案例</h3>
            <p class="cr-coming-note">请从首页项目案例列表进入查看公开项目。</p>
            <div class="cr-coming-actions">
              <a class="cr-contact-btn" href="${escapeHTML(prefix)}#work" style="text-decoration:none;">返回作品集 ${chevronIcon('right')}</a>
            </div>
          </div>
        </div></div>
      </div>
    </div>`;
    hydrateChevronIcons(root);
    return false;
  }

  document.title = `${project.title} / 项目案例 · 马弘雅卉`;
  const prev = navIndex > 0 ? NAV_PROJECTS[navIndex - 1] : null;
  const next = navIndex >= 0 && navIndex < totalCount - 1 ? NAV_PROJECTS[navIndex + 1] : null;
  const fullCase = false;

  root.innerHTML = `<div class="case-reader-overlay case-reader-page is-open is-standalone" id="caseReaderOverlay" data-active-case="${escapeHTML(project.slug || project.id || '')}">
    <div class="cr-sheet" role="region" aria-labelledby="caseReaderTitle">
      <header class="cr-topbar">
        <div class="cr-topbar-inner">
          <button class="cr-back-btn" type="button" data-cr-close aria-label="返回作品集">
            ${chevronIcon('left')}<span>返回作品集</span>
          </button>
          <div class="cr-topbar-center">
            <span class="cr-topbar-counter" id="crTopCounter">${pad2(index + 1)} / ${pad2(totalCount)}</span>
            <strong class="cr-topbar-title" id="crTopTitle">${escapeHTML(project.title)}</strong>
          </div>
          <div class="cr-topbar-pager">
            <button class="cr-pager-btn" id="crTopPrev" type="button" aria-label="上一个项目"${prev ? ` data-cr-open="${escapeHTML(prev.slug || prev.id)}"` : ' disabled'}>${chevronIcon('left')}<span>上一个</span></button>
            <button class="cr-pager-btn" id="crTopNext" type="button" aria-label="下一个项目"${next ? ` data-cr-open="${escapeHTML(next.slug || next.id)}"` : ' disabled'}><span>下一个</span>${chevronIcon('right')}</button>
          </div>
        </div>
      </header>
      <div class="cr-scroll" id="crScroll">
        <div class="cr-body" id="crBody"${fullCase ? ' hidden' : ''}></div>
      </div>
    </div>
  </div>`;

  const shell = $('#caseReaderOverlay', root);
  const crBody = $('#crBody', shell);
  const crScroll = $('#crScroll', shell);

  if (fullCase) {
    const frame = document.createElement('iframe');
    frame.dataset.storeCase = '';
    frame.title = project.title;
    frame.allowFullscreen = true;
    frame.style.cssText = 'display:block;width:100%;height:100%;border:0;background:white';
    frame.src = new URL('../assets/cases/wanji-app/case.html?v=20261224-v60.18', import.meta.url).href;
    crScroll.append(frame);
  } else {
    crBody.innerHTML = renderProjectBody(project, index, totalCount, { prefix, headingTag: 'h1' });
  }

  hydrateChevronIcons(shell);
  initCompareIn(crBody);
  initInteractiveTogglesIn(crBody);
  initReaderLightbox(shell);

  shell.addEventListener('click', (event) => {
    const jumpBtn = event.target.closest('[data-cr-jump]');
    if (jumpBtn) {
      const target = $('#' + jumpBtn.dataset.crJump, shell);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const openBtn = event.target.closest('[data-cr-open]');
    if (openBtn && !openBtn.disabled) {
      const targetSlug = openBtn.dataset.crOpen;
      if (targetSlug) window.location.href = `${prefix}${projectPath(targetSlug)}`;
      return;
    }
    if (event.target.closest('[data-cr-goto-contact]')) {
      window.location.href = `${prefix}#contact`;
      return;
    }
    if (event.target.closest('[data-cr-close]')) {
      window.location.href = `${prefix}#work`;
    }
  });

  return true;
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
