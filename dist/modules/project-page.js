import { DETAIL_PROJECTS, FEATURED_PROJECT_BY_SLUG, projectPath, projectIndexPath } from '../data/featured-projects.js?v=20261224-v60.14';
import { chevronIcon, hydrateChevronIcons } from './chevron-icon.js?v=arrow-icons-20261130-1';
import { renderEditorialCase } from './editorial-case-renderer.js?v=20261224-v60.14';

const ROOT_PREFIX = '../../';

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));
}

function projectNumber(project) {
  return String(project.number).padStart(2, '0');
}

function assetUrl(path) {
  return path ? `${ROOT_PREFIX}${String(path).replace(/^\.\//, '')}` : '';
}

function projectHref(project) {
  return `${ROOT_PREFIX}${projectPath(project.slug)}`;
}

function renderHeader() {
  return `<header class="topbar project-page-topbar" id="top">
    <a class="brand" href="${ROOT_PREFIX}#top" aria-label="返回首页">
      <img class="brand-logo" src="${ROOT_PREFIX}assets/harper-ma-logo.webp?v=20261216" alt="Harper Ma / 马弘雅卉" width="720" height="240" decoding="async" />
    </a>
    <div class="topbar-meta" aria-label="工作经验、职业定位与工作地点">
      <span class="topbar-meta-item topbar-meta-experience">5+ YEARS</span>
      <span class="topbar-meta-divider" aria-hidden="true"></span>
      <span class="topbar-meta-item topbar-meta-domain">PRODUCT DESIGNER</span>
      <span class="topbar-meta-divider topbar-meta-domain-divider" aria-hidden="true"></span>
      <span class="topbar-meta-item topbar-meta-location"><svg class="topbar-location-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21s6.5-6.1 6.5-11.2a6.5 6.5 0 1 0-13 0C5.5 14.9 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.2" /></svg><span>西安 / 成都</span></span>
    </div>
    <button class="nav-toggle" type="button" aria-label="打开导航" aria-expanded="false"><span></span><span></span></button>
    <nav class="nav" aria-label="主导航">
      <a class="nav-link" href="${ROOT_PREFIX}#home">首页</a>
      <a class="nav-link" href="${ROOT_PREFIX}#match">岗位适配分析</a>
      <a class="nav-link is-active" href="${ROOT_PREFIX}#work" aria-current="page">项目案例</a>
      <a class="nav-link" href="${ROOT_PREFIX}#experience">经历</a>
      <a class="nav-link nav-contact-mobile-link" href="${ROOT_PREFIX}#contact">联系我</a>
    </nav>
    <a class="nav-contact" href="${ROOT_PREFIX}#contact" aria-label="联系我"><svg class="nav-contact-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.7 3.8 8.8 7.5 7.3 9c.8 1.7 2.2 3.1 3.9 3.9l1.5-1.5 3.7 2.1c.5.3.7.9.5 1.4l-.7 2c-.2.5-.7.8-1.3.8C8.3 17.2 2.8 11.7 2.8 5.1c0-.6.3-1.1.8-1.3l2-.7c.5-.2 1.1.1 1.4.7Z" /></svg><span>联系我</span></a>
  </header>`;
}

function renderCover(project) {
  const source = project.heroImage || project.cover?.src;
  if (!source) return '';
  const alt = project.heroImageAlt || project.cover?.alt || `${project.title} 项目素材`;
  const caption = project.heroCaption || alt;
  return `<figure class="project-page-cover project-page-cover--hero">
    <button class="project-media-trigger project-page-cover-trigger" type="button" data-lightbox-trigger data-lightbox-src="${escapeHTML(assetUrl(source))}" data-lightbox-alt="${escapeHTML(alt)}" data-lightbox-caption="${escapeHTML(caption)}">
      <img class="project-page-cover-image project-page-cover-image--contain" src="${escapeHTML(assetUrl(source))}" alt="${escapeHTML(alt)}" decoding="async" fetchpriority="high" />
      <span class="project-media-open">点击放大</span>
    </button>
    <figcaption>${escapeHTML(caption)}</figcaption>
  </figure>`;
}

function renderMeta(project) {
  const values = [['项目角色', project.role], ['设计范围', project.scope], ['项目阶段', project.status]];
  const details = values.filter(([, value]) => value).map(([label, value]) =>
    `<div><dt>${label}</dt><dd>${escapeHTML(value)}</dd></div>`).join('');
  return details ? `<dl class="project-page-meta project-page-meta--top project-reveal">${details}</dl>` : '';
}

function mediaMap(project) {
  return new Map((Array.isArray(project.media) ? project.media : []).map((item) => [item.id, item]));
}

function renderMediaImage(media, className = '') {
  if (!media?.src) return '';
  return `<img class="project-media-image ${className}" src="${escapeHTML(assetUrl(media.src))}" alt="${escapeHTML(media.alt || '项目设计素材')}" loading="lazy" decoding="async" />`;
}

function renderMediaFigure(media, className = '') {
  if (!media?.src) {
    return `<div class="project-media-missing ${className}" role="status"><span>真实素材待补充</span><small>未使用虚构界面或随机 Mockup</small></div>`;
  }
  const caption = media.caption || '';
  return `<figure class="project-media-card ${className}">
    <button class="project-media-trigger" type="button" data-lightbox-trigger data-lightbox-src="${escapeHTML(assetUrl(media.src))}" data-lightbox-alt="${escapeHTML(media.alt || '项目设计素材')}" data-lightbox-caption="${escapeHTML(caption || media.alt || '')}">
      ${renderMediaImage(media)}
      <span class="project-media-open">点击放大</span>
    </button>
    ${caption ? `<figcaption>${escapeHTML(caption)}</figcaption>` : ''}
  </figure>`;
}

function renderCompareSide(source, label, alt, side) {
  if (source) return `<img class="project-compare-image" src="${escapeHTML(assetUrl(source))}" alt="${escapeHTML(alt || label)}" loading="lazy" decoding="async" />`;
  return `<div class="project-compare-demo-panel" aria-label="${escapeHTML(label)}交互演示占位">
    <span>INTERACTION DEMO</span>
    <strong>${escapeHTML(label)}</strong>
    <div class="project-demo-lines" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <small>${side === 'before' ? '待替换为真实旧版页面' : '待替换为真实新版页面'}</small>
  </div>`;
}

function renderCompare(media) {
  const caption = media?.caption || '';
  return `<div class="project-compare-block">
    <div class="project-compare" data-compare style="--compare-position: 50%;" aria-label="新旧页面拖拽对比">
      <div class="project-compare-stage" data-compare-stage>
        <div class="project-compare-layer project-compare-after">${renderCompareSide(media?.afterImage, '改版后', '改版后页面', 'after')}</div>
        <div class="project-compare-layer project-compare-before">${renderCompareSide(media?.beforeImage, '改版前', '改版前页面', 'before')}</div>
        <span class="project-compare-label project-compare-label--before">改版前</span>
        <span class="project-compare-label project-compare-label--after">改版后</span>
        <div class="project-compare-divider" aria-hidden="true"><button class="project-compare-handle" type="button" role="slider" aria-label="调整新旧页面分割位置" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="50%" data-compare-handle><span></span></button></div>
      </div>
      <div class="project-compare-controls" aria-label="对比显示控制">
        <button type="button" data-compare-set="0">完整改版前</button>
        <button type="button" data-compare-set="50">恢复 50%</button>
        <button type="button" data-compare-set="100">完整改版后</button>
      </div>
    </div>
    ${caption ? `<p class="project-media-caption">${escapeHTML(caption)}</p>` : ''}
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
    const resolvedSrc = assetUrl(state.media.src);
    const hotspotHtml = hs ? `
      <button type="button" class="cr-it-hotspot${tipAlignClass}" data-it-set="${escapeHTML(hs.target)}"
        style="left:${hs.left}%;top:${hs.top}%;width:${hs.width}%;height:${hs.height}%;"
        aria-label="${escapeHTML(hs.tip || '点击切换状态')}">
        <span class="cr-it-hotspot-ring" aria-hidden="true"></span>
        ${hs.tip ? `<span class="cr-it-hotspot-tip">${escapeHTML(hs.tip)}</span>` : ''}
      </button>` : '';

    return `<div class="cr-it-slide${idx === 0 ? ' is-active' : ''}" data-it-slide="${escapeHTML(state.id)}" data-it-badge="${escapeHTML(state.badge || '')}" data-it-src="${escapeHTML(resolvedSrc)}" data-it-alt="${escapeHTML(state.media.alt || state.label || '')}" data-it-caption="${escapeHTML(state.media.caption || state.badge || '')}"${idx === 0 ? '' : ' aria-hidden="true"'}>
      <img src="${escapeHTML(resolvedSrc)}" alt="${escapeHTML(state.media.alt || state.label || '交互状态演示')}" loading="lazy" decoding="async" />
      ${hotspotHtml}
    </div>`;
  }).join('');

  return `<div class="cr-it" data-interactive-toggle>
    <div class="cr-it-bar">
      <div class="cr-it-tabs" role="group" aria-label="交互状态切换">${tabsHtml}</div>
      <div class="cr-it-meta">
        ${initial.badge ? `<span class="cr-it-badge" data-it-badge-el>${escapeHTML(initial.badge)}</span>` : '<span class="cr-it-badge" data-it-badge-el hidden></span>'}
        <button type="button" class="cr-it-zoom" data-lightbox-trigger data-it-zoom-btn data-lightbox-src="${escapeHTML(assetUrl(initial.media.src))}" data-lightbox-alt="${escapeHTML(initial.media.alt || '')}" data-lightbox-caption="${escapeHTML(initial.media.caption || initial.badge || '')}">放大</button>
      </div>
    </div>
    <div class="cr-it-stage">${slidesHtml}</div>
    ${block.hint ? `<p class="cr-it-hint">${escapeHTML(block.hint)}</p>` : ''}
  </div>`;
}

function renderBlock(block, project, mediaById) {
  if (!block || typeof block !== 'object') return '';
  if (block.type === 'text') {
    return `<div class="project-block-text">${(block.paragraphs || []).map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}</div>`;
  }
  if (block.type === 'cards') {
    const items = Array.isArray(block.items) ? block.items : [];
    if (!items.length) return '';
    const cols = block.columns === 3 || items.length === 3 ? 3 : 2;
    return `<div class="cr-cards cr-cards--${cols}">${items.map((item) => `<article class="cr-card">${item.tag ? `<span class="cr-card-tag">${escapeHTML(item.tag)}</span>` : ''}<h4>${escapeHTML(item.title || '')}</h4><p>${escapeHTML(item.text || '')}</p></article>`).join('')}</div>`;
  }
  if (block.type === 'flow') {
    const steps = Array.isArray(block.steps) ? block.steps : [];
    if (!steps.length) return '';
    return `<ol class="cr-cards cr-cards--${Math.min(3, Math.max(2, steps.length))}">${steps.map((step, idx) => `<li class="cr-card" style="list-style:none;"><span class="cr-card-tag">${escapeHTML(step.step || String(idx + 1).padStart(2, '0'))}</span><h4>${escapeHTML(step.title || '')}</h4>${step.text ? `<p>${escapeHTML(step.text)}</p>` : ''}</li>`).join('')}</ol>`;
  }
  if (block.type === 'evidence') {
    const items = Array.isArray(block.items) ? block.items : [];
    if (!items.length) return '';
    return `<div class="cr-cards cr-cards--2">${items.map((item) => `<article class="cr-card">${item.tag ? `<span class="cr-card-tag">${escapeHTML(item.tag)}</span>` : ''}<h4>${escapeHTML(item.title || '')}</h4><pre style="margin:8px 0 0;padding:12px;border-radius:8px;background:#f8f8f6;overflow-x:auto;font:400 12px/1.6 ui-monospace,monospace;white-space:pre;"><code>${escapeHTML(item.code || '')}</code></pre></article>`).join('')}</div>`;
  }
  if (block.type === 'embed' && block.src) {
    const title = block.title || '高保真可交互原型';
    const note = block.note || '';
    const href = assetUrl(block.src);
    const chips = Array.isArray(block.chips) ? block.chips : [];
    return `<a class="cr-card" href="${escapeHTML(href)}" target="_blank" rel="noopener" style="display:block;text-decoration:none;border-color:rgba(0,0,0,0.12);padding:24px;">
      <span class="cr-card-tag">${escapeHTML(block.eyebrow || 'INTERACTIVE PROTOTYPE · DESKTOP FULL VIEW')}</span>
      <h4 style="font-size:18px;margin-bottom:8px;">${escapeHTML(title)}</h4>
      ${note ? `<p style="margin-bottom:12px;">${escapeHTML(note)}</p>` : ''}
      ${chips.length ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">${chips.map((c) => `<span style="padding:4px 10px;border-radius:999px;border:1px solid rgba(0,0,0,0.08);font-size:12px;color:#475569;background:#f8f8f6;">${escapeHTML(c)}</span>`).join('')}</div>` : ''}
      <span style="display:inline-flex;align-items:center;gap:6px;padding:10px 18px;border-radius:999px;background:#161616;color:#ffffff;font-size:13.5px;font-weight:560;">${escapeHTML(block.ctaLabel || '全屏体验交互原型')}${chevronIcon('right')}</span>
    </a>`;
  }
  if (block.type === 'summary') {
    return `<aside class="project-block-summary"><span>${escapeHTML(block.label || 'CONTENT STATUS')}</span><p>${escapeHTML(block.text || '')}</p></aside>`;
  }
  if (block.type === 'component') {
    return `<div class="project-component-placeholder"><span>CONTENT SLOT</span><h3>${escapeHTML(block.title || '组件展示容器')}</h3><p>${escapeHTML(block.text || '真实组件与规范证据待补充。')}</p><b>真实内容待完善</b></div>`;
  }
  if (block.type === 'image') return renderMediaFigure(mediaById.get(block.mediaId) || block.media, 'project-media-card--single');
  if (block.type === 'gallery') {
    const items = (block.mediaIds || []).map((id) => mediaById.get(id)).filter(Boolean);
    return `<div class="project-media-gallery">${items.length ? items.map((media) => renderMediaFigure(block.hideCaption ? { ...media, caption: '' } : media)).join('') : '<div class="project-media-missing" role="status"><span>真实素材待补充</span><small>当前没有可公开的页面素材。</small></div>'}</div>${block.caption ? `<p class="project-media-caption">${escapeHTML(block.caption)}</p>` : ''}`;
  }
  if (block.type === 'compare') return renderCompare(mediaById.get(block.mediaId) || block.media);
  if (block.type === 'interactive-toggle') return renderInteractiveToggle(block, mediaById);
  return '';
}

function renderChapter(section, project, index) {
  const headingId = `project-chapter-${section.id}`;
  const mediaById = mediaMap(project);
  const blocks = Array.isArray(section.blocks) ? section.blocks : [];
  const projectMedia = Array.isArray(project.media) ? project.media : [];
  const leadMedia = index === 0 && !project.explicitMedia
    ? projectMedia.find((media) => media?.src && media.src !== project.heroImage) || projectMedia.find((media) => media?.src)
    : null;
  const chapterLead = leadMedia ? renderMediaFigure(leadMedia, 'project-media-card--chapter-lead') : '';
  return `<article class="project-chapter project-reveal" id="${headingId}" data-project-chapter="${escapeHTML(section.id)}" aria-labelledby="${headingId}-title">
    <div class="project-chapter-index"><span>${escapeHTML(section.number)}</span><small>SECTION</small></div>
    <div class="project-chapter-content">
      <span class="project-chapter-kicker">${escapeHTML(section.number)} / CASE SECTION</span>
      <h2 id="${headingId}-title">${escapeHTML(section.title)}</h2>
      ${section.description ? `<p class="project-chapter-description">${escapeHTML(section.description)}</p>` : ''}
      ${blocks.length ? `<div class="project-chapter-blocks">${blocks.map((block) => renderBlock(block, project, mediaById)).join('')}</div>` : ''}
      ${chapterLead}
    </div>
  </article>`;
}

function renderToc(project, className = '') {
  return `<nav class="project-toc ${className}" aria-label="项目章节目录">
    <span class="project-toc-label">ON THIS PAGE</span>
    <ol>${project.sections.map((section) => `<li><a href="#project-chapter-${escapeHTML(section.id)}" data-chapter-link="${escapeHTML(section.id)}"><span>${escapeHTML(section.number)}</span><b>${escapeHTML(section.title)}</b></a></li>`).join('')}</ol>
  </nav>`;
}

function renderMobileToc(project) {
  return `<div class="project-mobile-toc">
    <button class="project-mobile-toc-toggle" type="button" aria-expanded="false" aria-controls="projectMobileTocPanel"><span>目录 / CONTENTS</span><span class="project-mobile-toc-chevron" data-chevron="down" aria-hidden="true"></span></button>
    <div class="project-mobile-toc-panel" id="projectMobileTocPanel" hidden>${renderToc(project, 'project-toc--mobile')}</div>
  </div>`;
}

function renderNextProject(project) {
  const readyProjects = DETAIL_PROJECTS.filter((item) => item.detailReady !== false && item.sections?.length);
  const index = readyProjects.indexOf(project);
  const next = index >= 0 ? readyProjects[index + 1] : null;
  const entry = next
    ? `<a class="project-next-link" href="${projectHref(next)}"><span>下一个项目</span><strong>${escapeHTML(next.title)}</strong>${chevronIcon('right')}</a>`
    : '';
  return `<nav class="project-next section-pad project-reveal" aria-label="项目案例切换">${entry}<a class="project-all-link" href="${ROOT_PREFIX}${projectIndexPath(project.slug)}">${chevronIcon('left')} 返回项目案例</a></nav>`;
}

function renderLightbox() {
  return `<div class="project-lightbox" id="projectLightbox" hidden>
    <div class="project-lightbox-backdrop" data-lightbox-close></div>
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

function renderProject(project) {
  if (project.layout === 'editorial') {
    const editorialMarkup = renderEditorialCase(project, { prefix: ROOT_PREFIX, mode: 'page' });
    if (editorialMarkup) {
      return `<div class="site-shell project-page-shell">
        ${renderHeader()}
        <main class="project-page-main cr-ed-page-wrap">
          <div class="project-page-topline cr-ed-page-topline"><a class="project-back-link" href="${ROOT_PREFIX}${projectIndexPath(project.slug)}">${chevronIcon('left')} 返回项目案例</a><span>PROJECT ${escapeHTML(projectNumber(project))} / ${String(DETAIL_PROJECTS.length).padStart(2, '0')}</span></div>
          ${editorialMarkup}
          ${renderNextProject(project)}
        </main>
        <footer class="footer section-pad project-page-footer"><span>© 2026 马弘雅卉</span><span>DESIGNED WITH INTENT / BUILT FOR THE NEXT OPPORTUNITY</span><span>XI'AN / CHENGDU</span></footer>
        ${renderLightbox()}
      </div>`;
    }
  }
  const cover = renderCover(project);
  return `<div class="site-shell project-page-shell">
    ${renderHeader()}
    <main class="project-page-main">
      <section class="project-page-overview section-pad" aria-labelledby="project-page-title">
        <div class="project-page-topline"><a class="project-back-link" href="${ROOT_PREFIX}${projectIndexPath(project.slug)}">${chevronIcon('left')} 返回项目案例</a><span>PROJECT ${escapeHTML(projectNumber(project))} / ${String(DETAIL_PROJECTS.length).padStart(2, '0')}</span></div>
        ${renderMeta(project)}
        <div class="project-page-hero${cover ? '' : ' project-page-hero--text'}">
          <div class="project-page-title-block project-reveal">
            <span class="project-page-case-label" lang="en">CASE STUDY</span>
            <h1 id="project-page-title">${escapeHTML(project.title)}</h1>
            <p class="project-page-summary">${escapeHTML(project.subtitle || project.description || project.summary)}</p>
            ${project.contentStatus ? `<p class="project-page-boundary">${escapeHTML(project.contentStatus)}</p>` : ''}
          </div>
          ${cover ? `<div class="project-page-hero-media project-reveal">${cover}</div>` : ''}
        </div>
      </section>

      <section class="project-reading section-pad" aria-label="项目详情阅读区">
        ${project.detailReady !== false && project.sections?.length ? `<div class="project-reading-inner">
          <div class="project-section-nav project-reveal" aria-label="项目章节导航">${renderToc(project, 'project-toc--top')}</div>
          <div class="project-main-column">
            ${renderMobileToc(project)}
            <div class="project-chapter-list">${project.sections.map((section, index) => renderChapter(section, project, index)).join('')}</div>
          </div>
        </div>` : `<div class="cr-card" style="max-width:720px;margin:0 auto;padding:28px;">
          <span class="cr-card-tag">CASE STUDY · 整理中</span>
          <h2 style="margin:0 0 10px;font-size:22px;">详细图文案例正在陆续脱敏整理</h2>
          <p style="margin:0 0 10px;">${escapeHTML(project.summary || '')}</p>
          <p style="margin:0;color:#606368;">该项目为真实工作交付经历，完整设计过程与界面细节正在脱敏整理中；如需提前了解，欢迎直接联系或在面试现场演示。</p>
        </div>`}
      </section>

      ${renderNextProject(project)}
    </main>
    <footer class="footer section-pad project-page-footer"><span>© 2026 马弘雅卉</span><span>DESIGNED WITH INTENT / BUILT FOR THE NEXT OPPORTUNITY</span><span>XI'AN / CHENGDU</span></footer>
    ${renderLightbox()}
  </div>`;
}

function initProjectNavigation(root) {
  const toggle = $('.nav-toggle', root);
  const nav = $('.nav', root);
  if (!toggle || !nav) return;
  const close = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  $$('a', nav).forEach((link) => link.addEventListener('click', close));
}

function initMobileContents(root) {
  const toggle = $('.project-mobile-toc-toggle', root);
  const panel = $('#projectMobileTocPanel', root);
  if (!toggle || !panel) return;
  const close = () => {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.classList.remove('is-open');
  };
  toggle.addEventListener('click', () => {
    const isOpen = panel.hidden;
    panel.hidden = !isOpen;
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.classList.toggle('is-open', isOpen);
  });
  $$('a[data-chapter-link]', panel).forEach((link) => link.addEventListener('click', close));
  document.addEventListener('click', (event) => {
    if (!panel.hidden && !event.target.closest('.project-mobile-toc')) close();
  });
}

function initChapterNavigation(root) {
  const chapters = $$('.project-chapter[data-project-chapter]', root);
  const links = $$('[data-chapter-link]', root);
  if (!chapters.length || !links.length) return;
  let activeId = chapters[0].dataset.projectChapter;
  let frame = 0;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const getFocusLine = () => {
    const navigation = [$('.project-section-nav', root), $('.project-mobile-toc', root)]
      .find((item) => {
        if (!item) return false;
        const rect = item.getBoundingClientRect();
        return rect.height > 0 && rect.top <= 180;
      });
    const navigationBottom = navigation?.getBoundingClientRect().bottom || 0;
    return Math.max(window.innerHeight * .3, navigationBottom + 72);
  };
  const setActive = (id) => {
    if (!id) return;
    activeId = id;
    links.forEach((link) => {
      const isActive = link.dataset.chapterLink === id;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const scrollToChapter = (id, updateHistory = true, behavior = reducedMotion ? 'auto' : 'smooth') => {
    const chapter = chapters.find((item) => item.dataset.projectChapter === id);
    if (!chapter) return;
    setActive(id);
    chapter.scrollIntoView({ behavior, block: 'start' });
    if (updateHistory) window.history.pushState({}, '', `#${chapter.id}`);
  };
  const update = () => {
    frame = 0;
    const focusLine = getFocusLine();
    const candidates = chapters
      .map((chapter) => ({ chapter, rect: chapter.getBoundingClientRect() }))
      .filter(({ rect }) => rect.top <= focusLine && rect.bottom >= focusLine);
    const current = candidates[0]?.chapter || chapters.find((chapter) => chapter.getBoundingClientRect().top > focusLine) || chapters[chapters.length - 1];
    setActive(current?.dataset.projectChapter);
  };
  const schedule = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(update);
  };
  links.forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    scrollToChapter(link.dataset.chapterLink);
  }));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(schedule, { threshold: [0, .2, .6], rootMargin: '-12% 0px -62% 0px' });
    chapters.forEach((chapter) => observer.observe(chapter));
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  const syncHash = () => {
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    if (id.startsWith('project-chapter-')) scrollToChapter(id, false, 'auto');
    else schedule();
  };
  window.addEventListener('hashchange', syncHash);
  window.addEventListener('popstate', syncHash);
  setActive(activeId);
  schedule();
  if (window.location.hash) window.requestAnimationFrame(syncHash);
}

function initProjectReveal(root) {
  const revealItems = $$('.project-reveal', root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
  revealItems.forEach((item) => observer.observe(item));
}

function initMediaErrorStates(root) {
  $$('img.project-page-cover-image, img.project-media-image, img.project-compare-image', root).forEach((image) => {
    const markError = () => {
      image.classList.add('is-load-error');
      const host = image.parentElement;
      if (!host || host.querySelector('.project-media-load-error')) return;
      const message = document.createElement('span');
      message.className = 'project-media-load-error';
      message.setAttribute('role', 'status');
      message.textContent = '图片加载失败 / 请替换真实素材';
      host.appendChild(message);
    };
    image.addEventListener('error', markError, { once: true });
    if (image.complete && image.naturalWidth === 0) markError();
  });
}

function initInteractiveToggles(root) {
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
        zoomBtn.dataset.lightboxSrc = nextSlide.dataset.itSrc || '';
        zoomBtn.dataset.lightboxAlt = nextSlide.dataset.itAlt || '';
        zoomBtn.dataset.lightboxCaption = nextSlide.dataset.itCaption || '';
      }
    };

    widget.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-it-set]');
      if (!trigger || !widget.contains(trigger)) return;
      activate(trigger.dataset.itSet);
    });
  });
}

function initCompare(root) {
  $$('.project-compare[data-compare]', root).forEach((compare) => {
    const stage = $('[data-compare-stage]', compare);
    const handle = $('[data-compare-handle]', compare);
    if (!stage || !handle) return;
    let pointerId = null;
    const setPosition = (value) => {
      const position = Math.max(0, Math.min(100, Number(value) || 0));
      compare.style.setProperty('--compare-position', `${position}%`);
      handle.setAttribute('aria-valuenow', String(Math.round(position)));
      handle.setAttribute('aria-valuetext', `${Math.round(position)}%`);
    };
    const eventPosition = (event) => {
      const rect = stage.getBoundingClientRect();
      return ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    };
    stage.addEventListener('pointerdown', (event) => {
      pointerId = event.pointerId;
      stage.setPointerCapture?.(pointerId);
      compare.classList.add('is-dragging');
      setPosition(eventPosition(event));
      event.preventDefault();
    });
    stage.addEventListener('pointermove', (event) => {
      if (pointerId === event.pointerId) setPosition(eventPosition(event));
    });
    const stopDrag = (event) => {
      if (pointerId !== event.pointerId) return;
      pointerId = null;
      compare.classList.remove('is-dragging');
      stage.releasePointerCapture?.(event.pointerId);
    };
    stage.addEventListener('pointerup', stopDrag);
    stage.addEventListener('pointercancel', stopDrag);
    handle.addEventListener('keydown', (event) => {
      const current = Number(handle.getAttribute('aria-valuenow')) || 50;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        setPosition(current + (event.key === 'ArrowRight' ? 5 : -5));
      } else if (event.key === 'Home') {
        event.preventDefault();
        setPosition(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        setPosition(100);
      }
    });
    $$('[data-compare-set]', compare).forEach((button) => button.addEventListener('click', () => setPosition(button.dataset.compareSet)));
  });
}

function initLightbox(root) {
  const lightbox = $('#projectLightbox', root);
  const stage = $('[data-lightbox-stage]', root);
  const image = $('[data-lightbox-image]', root);
  const caption = $('[data-lightbox-caption]', root);
  const error = $('[data-lightbox-error]', root);
  const zoomStatus = $('[data-lightbox-zoom-status]', root);
  if (!lightbox || !stage || !image) return;

  let activeTrigger = null;
  let scale = 1;
  let translateX = 0;
  let translateY = 0;
  let previousOverflow = '';
  const pointers = new Map();
  let dragState = null;
  let pinchState = null;

  const clampTranslation = () => {
    const maxX = Math.max(0, stage.clientWidth * (scale - 1) / 2);
    const maxY = Math.max(0, stage.clientHeight * (scale - 1) / 2);
    translateX = Math.max(-maxX, Math.min(maxX, translateX));
    translateY = Math.max(-maxY, Math.min(maxY, translateY));
  };
  const applyTransform = () => {
    clampTranslation();
    image.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`;
    if (zoomStatus) zoomStatus.textContent = `${Math.round(scale * 100)}%`;
  };
  const setScale = (next, origin) => {
    const previous = scale;
    scale = Math.max(1, Math.min(4, next));
    const rect = stage.getBoundingClientRect();
    const ox = origin?.x ?? rect.width / 2;
    const oy = origin?.y ?? rect.height / 2;
    const ratio = scale / previous;
    translateX = ox - (ox - translateX) * ratio;
    translateY = oy - (oy - translateY) * ratio;
    applyTransform();
  };
  const fit = () => {
    scale = 1;
    translateX = 0;
    translateY = 0;
    applyTransform();
  };
  const close = () => {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.documentElement.classList.remove('project-lightbox-open');
    document.body.style.overflow = previousOverflow;
    pointers.clear();
    dragState = null;
    pinchState = null;
    activeTrigger?.focus({ preventScroll: true });
    activeTrigger = null;
  };
  const open = (trigger) => {
    activeTrigger = trigger;
    image.hidden = false;
    if (error) error.hidden = true;
    image.src = trigger.dataset.lightboxSrc || '';
    image.alt = trigger.dataset.lightboxAlt || '项目设计素材';
    if (caption) caption.textContent = trigger.dataset.lightboxCaption || '';
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('project-lightbox-open');
    lightbox.hidden = false;
    fit();
    $('.project-lightbox-dialog', lightbox)?.focus({ preventScroll: true });
  };

  $$('[data-lightbox-trigger]', root).forEach((trigger) => trigger.addEventListener('click', () => open(trigger)));
  $$('[data-lightbox-close]', lightbox).forEach((button) => button.addEventListener('click', close));
  $('[data-lightbox-zoom-in]', lightbox)?.addEventListener('click', () => setScale(scale + .25));
  $('[data-lightbox-zoom-out]', lightbox)?.addEventListener('click', () => setScale(scale - .25));
  $('[data-lightbox-fit]', lightbox)?.addEventListener('click', fit);
  image.addEventListener('error', () => {
    image.hidden = true;
    if (error) error.hidden = false;
  });
  stage.addEventListener('wheel', (event) => {
    if (lightbox.hidden) return;
    event.preventDefault();
    const rect = stage.getBoundingClientRect();
    setScale(scale + (event.deltaY < 0 ? .18 : -.18), { x: event.clientX - rect.left, y: event.clientY - rect.top });
  }, { passive: false });
  stage.addEventListener('dblclick', (event) => {
    event.preventDefault();
    const rect = stage.getBoundingClientRect();
    setScale(scale > 1.05 ? 1 : 2.2, { x: event.clientX - rect.left, y: event.clientY - rect.top });
  });
  stage.addEventListener('pointerdown', (event) => {
    if (event.target.closest('.project-lightbox-toolbar')) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    stage.setPointerCapture?.(event.pointerId);
    if (pointers.size === 2) {
      const points = [...pointers.values()];
      pinchState = { distance: Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y), scale };
      dragState = null;
    } else if (scale > 1) {
      dragState = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, translateX, translateY };
    }
    event.preventDefault();
  });
  stage.addEventListener('pointermove', (event) => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size >= 2 && pinchState) {
      const points = [...pointers.values()];
      const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      setScale(pinchState.scale * distance / Math.max(1, pinchState.distance));
    } else if (dragState?.pointerId === event.pointerId) {
      translateX = dragState.translateX + event.clientX - dragState.x;
      translateY = dragState.translateY + event.clientY - dragState.y;
      applyTransform();
    }
  });
  const endPointer = (event) => {
    pointers.delete(event.pointerId);
    if (pointers.size < 2) pinchState = null;
    if (dragState?.pointerId === event.pointerId) dragState = null;
    stage.releasePointerCapture?.(event.pointerId);
  };
  stage.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', endPointer);
  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    const dialog = $('.project-lightbox-dialog', lightbox);
    const focusable = $$('button, [href], [tabindex]:not([tabindex="-1"])', dialog).filter((item) => !item.disabled);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

function initProjectPage() {
  const root = $('#projectPageRoot');
  if (!root) return;
  const slug = document.body.dataset.projectSlug;
  const project = FEATURED_PROJECT_BY_SLUG.get(slug);
  if (!project) {
    root.innerHTML = `<div class="site-shell project-page-shell">${renderHeader()}
      <main class="project-route-error section-pad"><h1>项目暂未公开</h1><a class="project-back-link" href="${ROOT_PREFIX}#work">${chevronIcon('left')} 返回项目案例</a></main>
    </div>`;
    initProjectNavigation(root);
    return;
  }

  document.title = `${project.title} / 项目案例 · 马弘雅卉`;
  root.innerHTML = renderProject(project);
  hydrateChevronIcons(root);
  initProjectNavigation(root);
  initMobileContents(root);
  initChapterNavigation(root);
  initProjectReveal(root);
  initMediaErrorStates(root);
  initCompare(root);
  initInteractiveToggles(root);
  initLightbox(root);
}

initProjectPage();
