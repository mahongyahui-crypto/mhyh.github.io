import { DETAIL_PROJECTS, projectPath } from '../data/featured-projects.js?v=20261229-v69.5';

let modalLoaderPromise = null;
function loadCaseReaderModal() {
  if (!modalLoaderPromise) {
    modalLoaderPromise = import('./case-reader-modal.js?v=20261229-v69.5');
  }
  return modalLoaderPromise;
}
if (typeof window.__OPEN_CASE_READER__ !== 'function') {
  window.__OPEN_CASE_READER__ = async (projectIdOrSlug, options = {}) => {
    const mod = await loadCaseReaderModal();
    return mod.openCaseReader(projectIdOrSlug, options);
  };
}
const hasQueryOnlyCase = !window.location.hash && Boolean(new URLSearchParams(window.location.search).get('case')?.trim());
if (/^#case[=\/]/.test(window.location.hash) || hasQueryOnlyCase) {
  loadCaseReaderModal();
}

const LOCAL_REVIEW_KEY = 'review-only';
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);
const PALETTES = [
  ['#dcebe6', '#edf3ed', '#cdd8d3'], ['#dce8f6', '#f0f5fb', '#cbdcf0'],
  ['#e6def0', '#f2edf6', '#d6c9e8'], ['#f0dfd2', '#f8eee6', '#e7cdbd'],
  ['#f2d9d6', '#faeeeb', '#e7c6c2'], ['#dce7ef', '#edf3f6', '#c8d9e3'],
  ['#eee0ea', '#f7edf4', '#e4cedf'], ['#e8e3f1', '#f3f0f8', '#d6cee7'],
  ['#d8e8ee', '#edf4f4', '#c6dce2'], ['#ece4d9', '#f5f0e9', '#ded2c4'],
  ['#e2e9df', '#f0f4ed', '#d0ddca']
];

const caseMarkup = `
  <section class="case-section" aria-label="精选作品">
    <div class="story-track" data-story-track>
      <div class="sticky-stage" data-sticky-stage>
        <div class="stage-content" data-carousel-region>
          <div class="showcase-stack">
            <div class="carousel-window" data-carousel-window role="region" aria-label="精选作品轮播">
              <div class="ambient-light" aria-hidden="true"></div>
              <div class="carousel-sizer" aria-hidden="true"></div>
              <div class="poster-track" data-poster-track></div>
              <p class="carousel-empty" data-carousel-empty hidden>当前没有可展示的精选项目。</p>
              <button class="carousel-arrow carousel-arrow--prev" type="button" data-step="-1" aria-label="上一个精选项目"></button>
              <button class="carousel-arrow carousel-arrow--next" type="button" data-step="1" aria-label="下一个精选项目"></button>
              <p class="drag-hint" aria-hidden="true"><span>拖动或横向滑动浏览</span></p>
            </div>
            <div class="case-controls">
              <p class="controls-eyebrow">SELECTED WORKS · 精选作品</p>
              <div class="playback-row">
                <span class="project-counter" data-active-counter aria-live="polite">00 / 00</span>
                <svg class="wave-progress" data-mode="index" viewBox="0 0 240 16" role="progressbar" aria-label="精选作品轮播进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="00 / 00" focusable="false">
                  <defs><clipPath id="case-wave-progress-clip" clipPathUnits="userSpaceOnUse"><rect data-wave-clip x="0" y="0" width="0" height="16" /></clipPath></defs>
                  <path class="wave-track" d="M1 8H239" />
                  <path class="wave-fill" data-wave-path clip-path="url(#case-wave-progress-clip)" d="M1 8 C4 5 7 11 10 8 S16 5 19 8 S25 11 28 8 S34 5 37 8 S43 11 46 8 S52 5 55 8 S61 11 64 8 S70 5 73 8 S79 11 82 8 S88 5 91 8 S97 11 100 8 S106 5 109 8 S115 11 118 8 S124 5 127 8 S133 11 136 8 S142 5 145 8 S151 11 154 8 S160 5 163 8 S169 11 172 8 S178 5 181 8 S187 11 190 8 S196 5 199 8 S205 11 208 8 S214 5 217 8 S223 11 226 8 S232 5 235 8 S238 11 239 8" />
                </svg>
                <button class="play-toggle" type="button" data-play-toggle aria-label="暂停自动播放" aria-pressed="false"></button>
              </div>
              <h2 class="active-title" data-active-title>暂无项目</h2>
              <p class="active-summary" data-active-summary>精选项目公开后将在这里展示。</p>
            </div>
          </div>
        </div>
        <div class="entrance-mask" data-entrance-mask aria-hidden="true"></div>
        <div class="entrance-title" data-entrance-title>
          <div class="title-lockup">
            <h2 id="case-entrance-title"><span class="title-solid">THINK.</span><span class="title-outline">MAKE.</span></h2>
            <p>从思考到实践</p>
          </div>
        </div>
        <span class="sr-only" data-story-state aria-live="polite">标题入场</span>
      </div>
      <div class="story-spacer" aria-hidden="true"><span data-story-travel></span><span data-browse-hold></span></div>
    </div>
  </section>
  <section class="archive-section" data-archive aria-labelledby="archive-heading">
    <div class="archive-collapsed" data-archive-collapsed>
      <button class="folder-toggle folder-toggle--collapsed" type="button" data-archive-toggle aria-expanded="false" aria-controls="archive-expanded" aria-label="打开全部项目档案">
        <span class="folder-art" aria-hidden="true"><span class="folder-back"></span><span class="folder-paper folder-paper--one"></span><span class="folder-paper folder-paper--two"></span><span class="folder-paper folder-paper--three"></span><span class="folder-front"><span>ARCHIVE</span><small data-file-count>00 FILES</small></span></span>
      </button>
      <div class="archive-copy"><span class="archive-eyebrow">PROJECT ARCHIVE</span><h2 id="archive-heading">全部项目档案库</h2><span class="archive-copy-count" data-copy-count>00 FILES</span></div>
      <p class="archive-description">收录历年全部真实产品实践，按类型检索与快速查阅。</p>
      <button class="archive-open-link" type="button" data-archive-open aria-controls="archive-expanded">打开档案<svg class="chevron-svg" viewBox="0 0 14 14" aria-hidden="true"><path d="m5 3 4 4-4 4" /></svg></button>
    </div>
    <div class="archive-expander" data-archive-expander>
      <div class="archive-expander-clip" data-archive-clip>
        <div class="archive-expander-inner" id="archive-expanded" data-archive-expanded aria-hidden="true" inert>
          <div class="archive-browser">
            <aside class="archive-folder-column"><div class="archive-folder-slot" aria-hidden="true"></div><button class="archive-close-link" type="button" data-archive-close>收起档案<svg class="chevron-svg" viewBox="0 0 14 14" aria-hidden="true"><path d="m3 9 4-4 4 4" /></svg></button></aside>
            <div class="archive-files-column">
              <div class="archive-files-heading"><span>PROJECT INDEX</span><span data-files-heading-count>00 FILES</span></div>
              <div class="archive-filters" data-archive-filters role="tablist" aria-label="按产品类型筛选"></div>
              <div class="archive-grid" data-archive-grid aria-label="项目文件"></div>
              <div class="archive-pagination" data-archive-pagination><button class="page-button" type="button" data-page="-1" aria-label="上一页"></button><span data-page-label>01 / 01</span><button class="page-button" type="button" data-page="1" aria-label="下一页"></button></div>
            </div>
            <aside class="archive-preview" data-archive-preview aria-live="polite" aria-label="当前项目快速预览"></aside>
          </div>
        </div>
      </div>
      <div class="archive-expanded-visual-layer" data-archive-folder-visual aria-hidden="true" inert>
        <div class="archive-folder-visual-cell"><button class="folder-toggle folder-toggle--expanded" type="button" data-archive-toggle aria-expanded="false" aria-controls="archive-expanded" aria-label="收起全部项目档案">
          <span class="folder-art" aria-hidden="true"><span class="folder-back"></span><span class="folder-paper folder-paper--one"></span><span class="folder-paper folder-paper--two"></span><span class="folder-paper folder-paper--three"></span><span class="folder-front"><span>ARCHIVE</span><small data-file-count>00 FILES</small></span></span>
        </button></div>
      </div>
    </div>
  </section>`;

function isLocalReview() {
  return LOCAL_HOSTS.has(location.hostname) && new URLSearchParams(location.search).get(LOCAL_REVIEW_KEY) === '1';
}

function projectForCarousel(project, index, localReview) {
  if (localReview) {
    const image = project.image ? new URL(project.image, 'http://127.0.0.1:4180/').href : '';
    return { ...project, image };
  }
  const media = project.poster || project.cover || (project.heroImage ? { src: project.heroImage, alt: project.heroImageAlt } : null);
  const motif = /orbit|glass/i.test(project.posterTheme || project.theme || '') ? 'orbit' : 'ribbon';
  const caseUrl = project.detailReady === false ? '' : projectPath(project.slug);
  return {
    id: project.id || project.slug || String(index + 1),
    title: project.title,
    featured: project.featured === true,
    featuredOrder: Number.isFinite(project.featuredOrder) ? project.featuredOrder : null,
    summary: project.featuredSummary || project.summary || project.description || '',
    cardSummary: project.cardSummary || project.featuredSummary || project.summary || project.description || '',
    type: project.category || project.type || 'PRODUCT DESIGN',
    category: project.archiveCategory || project.category || '其他',
    year: project.year || '',
    background: project.background || project.summary || '',
    role: project.archiveRole || project.role || '',
    contribution: project.contribution || project.cardSummary || '',
    palette: Array.isArray(project.palette) ? project.palette : PALETTES[index % PALETTES.length],
    ambient: project.ambient || '',
    motif,
    image: media?.src || '',
    imageAlt: media?.alt || project.title,
    poster: media?.src || '',
    posterMode: project.posterMode || '',
    thumbnail: project.thumbnail || '',
    thumbnailAlt: project.thumbnailAlt || project.title,
    previewImage: project.previewImage || '',
    previewImageAlt: project.previewImageAlt || project.title,
    imageKind: project.imageKind || 'wide',
    published: project.published === true,
    demoVisible: true,
    publicPermission: project.publicPermission || '已公开',
    status: project.status || project.contentStatus || '',
    detailReady: project.detailReady !== false,
    detailHref: caseUrl,
    caseUrl
  };
}

export async function initFeaturedWork() {
  const root = document.querySelector('[data-featured-work-root]');
  if (!root) return;
  const localReview = isLocalReview();
  let source = DETAIL_PROJECTS;
  if (localReview) {
    try {
      const { PROJECTS } = await import('../data/v59-local-review-projects.js?v=59.31');
      source = PROJECTS;
    } catch (error) {
      console.error('Unable to load local V5.9.31 review projects.', error);
    }
  }
  const visibleSource = localReview ? source : source.filter((project) => project.detailReady !== false);
  const projects = visibleSource.map((project, index) => projectForCarousel(project, index, localReview));
  window.__CASE_V59_PROJECTS__ = projects;
  root.innerHTML = caseMarkup;
  root.dataset.caseReviewMode = localReview ? 'local' : 'public';
  root.style.setProperty('--case-header-height', `${Math.ceil(document.querySelector('.topbar')?.getBoundingClientRect().height || 76)}px`);
  await import('./case-studies-v59.js?v=20261225-v60.66');
}
