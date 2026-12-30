const PROJECTS = Array.isArray(window.__CASE_V59_PROJECTS__) ? window.__CASE_V59_PROJECTS__ : [];

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const smoothstep = (value) => {
  const x = clamp(value, 0, 1);
  return x * x * (3 - 2 * x);
};
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
const number = (value) => String(value).padStart(2, "0");
const icon = (direction, className = "") => {
  const points = direction === "left" ? "M9 3 5 7l4 4" : direction === "up" ? "M3 9l4-4 4 4" : direction === "down" ? "M3 5l4 4 4-4" : "M5 3l4 4-4 4";
  return '<svg class="chevron-svg ' + className + '" viewBox="0 0 14 14" aria-hidden="true"><path d="' + points + '"/></svg>';
};

const search = new URLSearchParams(location.search);
const qaCount = search.has("qa-count") ? Number(search.get("qa-count")) : null;
const archiveAllProjects = Number.isInteger(qaCount) ? PROJECTS.slice(0, clamp(qaCount, 0, PROJECTS.length)) : PROJECTS.slice();
const configuredFeatured = archiveAllProjects
  .filter((project) => project.featured === true)
  .sort((a, b) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999));
const carouselProjects = configuredFeatured.length ? configuredFeatured : archiveAllProjects.slice();
// Keep at least 7 ring cards so -edge/+edge buffer slots exist for silky fade-in/out identical to the full ring.
const ringRepeat = carouselProjects.length >= 3 && carouselProjects.length < 7 ? 2 : 1;
const ringCards = Array.from({ length: carouselProjects.length * ringRepeat }, (_, ringIndex) => ({
  ringIndex,
  projectIndex: ringIndex % carouselProjects.length,
  project: carouselProjects[ringIndex % carouselProjects.length]
}));

const CATEGORY_ORDER = ["B端系统", "App / 小程序", "交易平台", "设计系统"];
const ALL_CATEGORY = "全部";
const archiveCategories = (() => {
  const counts = new Map();
  archiveAllProjects.forEach((project) => {
    const cat = project.category || "";
    if (!cat) return;
    counts.set(cat, (counts.get(cat) || 0) + 1);
  });
  const ordered = [];
  CATEGORY_ORDER.forEach((cat) => {
    if (counts.get(cat) > 0) ordered.push({ name: cat, count: counts.get(cat) });
  });
  counts.forEach((count, cat) => {
    if (count > 0 && !CATEGORY_ORDER.includes(cat)) ordered.push({ name: cat, count });
  });
  return [{ name: ALL_CATEGORY, count: archiveAllProjects.length }, ...ordered];
})();

let activeArchiveCategory = ALL_CATEGORY;
function getFilteredArchiveProjects() {
  if (activeArchiveCategory === ALL_CATEGORY) return archiveAllProjects;
  return archiveAllProjects.filter((project) => project.category === activeArchiveCategory);
}
const AMBIENT_COLORS = [
  "#7ba98e", "#7c9ed2", "#a287c3", "#c28f68", "#c98286", "#7faabd",
  "#b77ba8", "#9884c1", "#6daeba", "#b79a71", "#82aa7e"
];
const section = $("#work");
const storyTrack = $("[data-story-track]");
const stickyStage = $("[data-sticky-stage]");
const storyTravelSpacer = $("[data-story-travel]");
const browseHoldSpacer = $("[data-browse-hold]");
const stageContent = $("[data-carousel-region]");
const carouselWindow = $("[data-carousel-window]");
const carouselEmpty = $("[data-carousel-empty]");
const posterTrack = $("[data-poster-track]");
const mask = $("[data-entrance-mask]");
const titleLayer = $("[data-entrance-title]");
const storyStateLabel = $("[data-story-state]");
const archive = $("[data-archive]");
const archiveCollapsed = $("[data-archive-collapsed]");
const archiveExpander = $("[data-archive-expander]");
const archiveFolderVisual = $("[data-archive-folder-visual]");
const archiveExpanded = $("[data-archive-expanded]");
const archiveFilters = $("[data-archive-filters]");
const archiveGrid = $("[data-archive-grid]");
const archivePreview = $("[data-archive-preview]");
const playButton = $("[data-play-toggle]");
const waveSvg = $(".wave-progress");
const waveClip = $("[data-wave-clip]");
const ambientLight = $(".ambient-light");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");

const STORAGE_KEY = "harper-v71-featured-state";
let savedState = {};
try { savedState = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}"); } catch (_) {}
let activeIndex = carouselProjects.length ? clamp(Number(savedState.carouselIndex) || 0, 0, carouselProjects.length - 1) : 0;
let ringCenter = activeIndex;
let archivePage = 0;
let archiveSelected = archiveAllProjects.length ? clamp(Number(savedState.archiveSelected) || 0, 0, archiveAllProjects.length - 1) : 0;
let archiveOpen = false;
let archiveTransitionToken = 0;
let archiveScrollAnchors = null;
let currentProgress = 0;
let scrollStart = 0;
let scrollTravel = 1;
let browseHold = 0;
let stageMode = "sticky";
let scrollRaf = 0;
let geometryObserver = null;
let observerStageVisible = false;
let archiveVisible = false;
let pointerInside = false;
let keyboardFocusInside = false;
let dragging = false;
let dragActive = false;
let pointerCaptured = false;
let dragStartX = 0;
let dragStartY = 0;
let dragOffset = 0;
let suppressClick = false;
let lastDragResult = null;
let hoverCard = null;
let hoverFired = false;
let hoverTriggeredCard = null;
let hoverTransitionTimer = 0;
let lastDirection = 1;
let autoFrame = 0;
let autoStartedAt = 0;
let playbackProgress = 0;
let userPaused = false;
let interactionCooling = false;
let wheelLock = false;
let wheelUnlockTimer = 0;
let interactionResumeTimer = 0;
let slotStep = 0;
let resizeTimer = 0;
let entryState = "intro";

const resizeProbe = document.createElement("span");
resizeProbe.className = "step-measure";
resizeProbe.setAttribute("aria-hidden", "true");
carouselWindow.append(resizeProbe);

function saved() {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
      carouselIndex: activeIndex,
      archiveSelected,
      archivePage
    }));
  } catch (_) {}
}

function modularDistance(ringIndex, center) {
  const count = ringCards.length;
  if (count < 2) return 0;
  let delta = (ringIndex - center + count) % count;
  if (delta > count / 2) delta -= count;
  if (count % 2 === 0 && delta === count / 2) delta = lastDirection > 0 ? delta : -delta;
  return delta;
}

function artMarkup(project, usage) {
  if (project.image) {
    const kind = project.posterMode === "float"
      ? "poster-art--float"
      : project.imageKind === "portrait" ? "poster-art--portrait" : project.imageKind === "mixed" ? "poster-art--mixed" : "";
    return '<span class="poster-art ' + kind + '"><img src="' + escapeHTML(project.image) + '" alt="' + escapeHTML(project.imageAlt || "") + '" loading="lazy" decoding="async" draggable="false"></span>';
  }
  return '<span class="poster-art poster-art--concept"><span class="' + (project.motif === "ribbon" ? "concept-ribbon" : "concept-orbit") + '"></span><span class="concept-label">CASE STUDY / 整理中</span></span>';
}

function posterMarkup(cardItem) {
  const { ringIndex, projectIndex, project } = cardItem;
  const palette = project.palette;
  const cardCopy = project.cardSummary || project.summary;
  const footLabel = project.detailReady && project.detailHref ? "查看完整案例" : "查看项目概览";
  return '<button class="poster" type="button" data-ring-index="' + ringIndex + '" data-project-index="' + projectIndex + '" data-project-id="' + escapeHTML(project.id) + '" data-motif="' + escapeHTML(project.motif) + '" data-slot="hidden" aria-label="' + number(projectIndex + 1) + " " + escapeHTML(project.title) + (project.detailReady && project.detailHref ? "，点击进入项目详情" : "，详情内容待补充") + '" tabindex="-1" style="--tone-a:' + palette[0] + ";--tone-b:" + palette[1] + ";--tone-c:" + palette[2] + '">' +
    '<span class="poster-paper" data-motif="' + escapeHTML(project.motif) + '">' +
      '<span class="poster-topline"><span>' + number(projectIndex + 1) + '</span><span class="poster-type">' + escapeHTML(project.type) + '</span></span>' +
      '<span class="poster-heading">' + escapeHTML(project.title) + '</span>' +
      '<span class="poster-summary">' + escapeHTML(cardCopy) + '</span>' +
      artMarkup(project, "poster") +
      '<span class="poster-foot"><span>' + footLabel + '</span>' + icon("right") + '</span>' +
    '</span></button>';
}

function mountProjects() {
  posterTrack.innerHTML = ringCards.map(posterMarkup).join("");
  carouselWindow.dataset.empty = carouselProjects.length ? "false" : "true";
  carouselEmpty.hidden = carouselProjects.length > 0;
  $$("[data-file-count], [data-copy-count]").forEach((node) => { node.textContent = number(archiveAllProjects.length) + " FILES"; });
  const canStep = carouselProjects.length > 1;
  $$("[data-step]", carouselWindow).forEach((button) => { button.disabled = !canStep; });
  playButton.disabled = !canStep;
  if (!carouselProjects.length) {
    $("[data-active-counter]").textContent = "00 / 00";
    const emptyTitle = $("[data-active-title]");
    const emptySummary = $("[data-active-summary]");
    if (emptyTitle) emptyTitle.textContent = "暂无项目";
    if (emptySummary) emptySummary.textContent = "精选项目公开后将在这里展示。";
  }
}

function openProjectDetail(project) {
  if (!project) return false;
  if (typeof window.__OPEN_CASE_READER__ === "function") {
    return window.__OPEN_CASE_READER__(project.id);
  }
  if (!project.detailReady || !project.detailHref) return false;
  window.open(project.detailHref, "_blank", "noopener,noreferrer");
  return true;
}

function updatePosterPositions() {
  if (!carouselProjects.length) return;
  const windowRect = carouselWindow.getBoundingClientRect();
  slotStep = resizeProbe.getBoundingClientRect().width || windowRect.width * .18;
  posterTrack.style.setProperty("--drag-offset", dragOffset + "px");
  const snappedCards = [];
  $$(".poster", posterTrack).forEach((card) => {
    const ringIndex = Number(card.dataset.ringIndex);
    const prevDistance = card.dataset.distance !== undefined ? Number(card.dataset.distance) : null;
    const distance = modularDistance(ringIndex, ringCenter);
    const absolute = Math.abs(distance);
    let slot = String(distance);
    if (absolute > 2 && absolute <= 3) slot = distance < 0 ? "-edge" : "edge";
    if (absolute > 3) slot = "hidden";

    // Identical to live ring: only hidden/edge cards (|distance| >= 3, opacity 0) teleport across the back.
    const wrappedAcrossRing = prevDistance !== null && Math.abs(distance - prevDistance) > 2 && (Math.abs(prevDistance) >= 3 || absolute >= 3);
    if (wrappedAcrossRing) {
      card.style.transition = "none";
      snappedCards.push(card);
    }

    card.dataset.slot = slot;
    card.dataset.distance = String(distance);
    card.style.setProperty("--distance", String(distance));
    card.style.setProperty("--offset-x", distance * slotStep + "px");
    card.setAttribute("aria-current", distance === 0 ? "true" : "false");
    card.tabIndex = absolute <= 2 ? 0 : -1;
    card.setAttribute("aria-hidden", absolute > 2 ? "true" : "false");
  });
  if (snappedCards.length) {
    posterTrack.offsetWidth;
    snappedCards.forEach((card) => { card.style.transition = ""; });
  }
}

function updateActiveCopy() {
  const project = carouselProjects[activeIndex];
  if (!project) return;
  $("[data-active-counter]").textContent = number(activeIndex + 1) + " / " + number(carouselProjects.length);
  const activeTitleNode = $("[data-active-title]");
  const activeSummaryNode = $("[data-active-summary]");
  if (activeTitleNode) activeTitleNode.textContent = project.title;
  if (activeSummaryNode) activeSummaryNode.textContent = project.summary;
  const ambient = project.ambient || project.palette[2];
  stageContent.style.setProperty("--case-tone", project.palette[0]);
  stageContent.style.setProperty("--case-accent", project.palette[2]);
  stageContent.style.setProperty("--case-ambient", ambient);
  ambientLight.style.setProperty("--case-tone", project.palette[0]);
  ambientLight.style.setProperty("--case-accent", project.palette[2]);
  ambientLight.style.setProperty("--case-ambient", ambient);
  syncIndexProgress();
  updatePosterPositions();
  saved();
}

function syncIndexProgress() {
  playbackProgress = carouselProjects.length ? (activeIndex + 1) / carouselProjects.length : 0;
  posterTrack.style.setProperty("--play-progress", String(playbackProgress));
  waveClip.setAttribute("width", String(240 * playbackProgress));
  waveSvg.dataset.mode = "index";
  waveSvg.setAttribute("aria-valuenow", String(Math.round(playbackProgress * 100)));
  waveSvg.setAttribute("aria-valuetext", number(activeIndex + 1) + " / " + number(carouselProjects.length));
}

function updatePlayButton() {
  playButton.setAttribute("aria-pressed", userPaused ? "true" : "false");
  playButton.setAttribute("aria-label", userPaused ? "继续自动播放" : "暂停自动播放");
}

function canAutoplay() {
  return carouselProjects.length > 1 &&
    !reducedMotion.matches &&
    entryState === "ready" &&
    observerStageVisible &&
    !archiveOpen &&
    !archiveVisible &&
    !pointerInside &&
    !keyboardFocusInside &&
    !dragging &&
    !interactionCooling &&
    !userPaused &&
    document.visibilityState === "visible";
}

function stopAutoplay() {
  if (autoFrame) cancelAnimationFrame(autoFrame);
  autoFrame = 0;
  autoStartedAt = 0;
}

function autoplayFrame(now) {
  autoFrame = 0;
  if (!canAutoplay()) {
    stopAutoplay();
    return;
  }
  if (!autoStartedAt) autoStartedAt = now;
  const elapsed = now - autoStartedAt;
  if (elapsed >= 6000) {
    stepRingByDelta(1, "autoplay");
    autoStartedAt = now;
  }
  autoFrame = requestAnimationFrame(autoplayFrame);
}

function syncAutoplay() {
  updatePlayButton();
  if (!canAutoplay()) {
    stopAutoplay();
    return;
  }
  if (!autoFrame) {
    autoStartedAt = performance.now();
    autoFrame = requestAnimationFrame(autoplayFrame);
  }
}

function setTemporaryInteraction(ms = 900) {
  clearTimeout(interactionResumeTimer);
  interactionCooling = true;
  stopAutoplay();
  interactionResumeTimer = setTimeout(() => {
    interactionCooling = false;
    syncAutoplay();
  }, ms);
}

function stepRingByDelta(delta, source = "manual") {
  if (carouselProjects.length < 2 || !delta) return;
  lastDirection = delta > 0 ? 1 : -1;
  clearTimeout(hoverTransitionTimer);
  hoverTransitionTimer = 0;
  if (source === "hover" && delta && !reducedMotion.matches) {
    posterTrack.dataset.transitionSource = "hover";
    hoverTransitionTimer = setTimeout(() => {
      delete posterTrack.dataset.transitionSource;
      hoverTransitionTimer = 0;
    }, 1100);
  } else {
    delete posterTrack.dataset.transitionSource;
  }
  ringCenter = ((ringCenter + delta) % ringCards.length + ringCards.length) % ringCards.length;
  activeIndex = ringCenter % carouselProjects.length;
  updateActiveCopy();
  if (source === "autoplay") {
    autoStartedAt = performance.now();
  } else {
    setTemporaryInteraction(900);
    syncAutoplay();
  }
}

function changeActive(index, source = "manual") {
  if (carouselProjects.length < 2) return;
  const next = (index % carouselProjects.length + carouselProjects.length) % carouselProjects.length;
  let delta = next - activeIndex;
  if (delta > carouselProjects.length / 2) delta -= carouselProjects.length;
  if (delta < -carouselProjects.length / 2) delta += carouselProjects.length;
  stepRingByDelta(delta, source);
}

let currentStageTop = 92;

function readStageTop() {
  const headerHeight = Math.ceil(document.querySelector('.topbar')?.getBoundingClientRect().height || 76);
  const value = headerHeight + 16;
  currentStageTop = value;
  document.querySelector('[data-featured-work-root]')?.style.setProperty('--case-header-height', `${headerHeight}px`);
  stickyStage.style.top = `${value}px`;
  return value;
}

function setScrollGeometry() {
  const stageTop = readStageTop();
  const sectionTop = section.getBoundingClientRect().top + window.scrollY;
  scrollStart = Math.max(0, sectionTop - stageTop);
  if (reducedMotion.matches) {
    stageMode = "flow";
    browseHold = 0;
    stickyStage.classList.add("is-flow", "is-ready", "is-reduced-motion");
    stickyStage.style.top = "";
    scrollTravel = 1;
    updateEntrance();
    return;
  }

  stickyStage.classList.remove("is-reduced-motion", "is-flow");
  scrollTravel = Math.max(1, storyTravelSpacer.getBoundingClientRect().height);
  browseHold = Math.max(0, browseHoldSpacer.getBoundingClientRect().height);
  const availableHeight = Math.max(1, innerHeight - stageTop);
  stageMode = stickyStage.getBoundingClientRect().height > availableHeight + 1 ? "natural-tall" : "sticky";
  updateEntrance();
}

function updateEntrance() {
  const bypassEntrance = reducedMotion.matches;
  if (!bypassEntrance) {
    const liveSectionTop = section.getBoundingClientRect().top + window.scrollY;
    scrollStart = Math.max(0, liveSectionTop - currentStageTop);
    const liveTravel = storyTravelSpacer.getBoundingClientRect().height;
    if (liveTravel > 1) scrollTravel = liveTravel;
  }
  const progress = bypassEntrance ? 1 : clamp((window.scrollY - scrollStart) / Math.max(1, scrollTravel), 0, 1);
  currentProgress = progress;
  const titleOut = smoothstep((progress - .06) / .42);
  const maskOut = smoothstep((progress - .16) / .82);
  const carouselSettle = 1 - smoothstep(progress / .90);
  const titleOpacity = bypassEntrance ? 1 : 1 - titleOut;
  const maskOpacity = bypassEntrance ? 0 : 1 - maskOut;
  const titleTravel = stageMode === "natural-tall" ? 40 : 88;
  const titleShift = bypassEntrance ? 0 : -titleTravel * smoothstep((progress - .04) / .62);
  const contentShift = bypassEntrance ? 0 : 34 * carouselSettle;
  const contentScale = bypassEntrance ? 1 : 1 - 0.035 * carouselSettle;
  stickyStage.style.setProperty("--title-opacity", String(titleOpacity));
  stickyStage.style.setProperty("--mask-opacity", String(maskOpacity));
  stickyStage.style.setProperty("--title-shift", titleShift + "px");
  stageContent.style.setProperty("--content-shift", contentShift + "px");
  stageContent.style.setProperty("--content-scale", contentScale.toFixed(4));
  // Enable browsing as soon as the title has cleared and cards are visibly unveiled.
  const visualSettled = titleOpacity <= .02 && maskOpacity <= .25;
  const ready = bypassEntrance || visualSettled;
  entryState = ready ? "ready" : progress <= .015 ? "intro" : "transition";
  stickyStage.classList.toggle("is-ready", ready);
  stickyStage.classList.toggle("is-reduced-motion", reducedMotion.matches);
  stageContent.inert = !ready;
  stageContent.setAttribute("aria-hidden", ready ? "false" : "true");
  titleLayer.setAttribute("aria-hidden", ready && !reducedMotion.matches ? "true" : "false");
  storyStateLabel.textContent = entryState === "intro" ? "标题入场" : entryState === "transition" ? "滚动转场" : "项目浏览";
  syncAutoplay();
}

function requestEntranceUpdate() {
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = 0;
    updateEntrance();
  });
}

function renderArchiveFilters() {
  if (!archiveFilters) return;
  archiveFilters.innerHTML = archiveCategories.map((cat) => {
    const isActive = cat.name === activeArchiveCategory;
    return '<button class="archive-filter-btn" type="button" role="tab" data-archive-filter="' + escapeHTML(cat.name) + '" aria-selected="' + (isActive ? "true" : "false") + '">' +
      '<span>' + escapeHTML(cat.name) + '</span><span class="archive-filter-count">' + cat.count + '</span></button>';
  }).join("");
}

function setArchiveCategory(category) {
  if (!category || category === activeArchiveCategory) return;
  activeArchiveCategory = category;
  archivePage = 0;
  archiveSelected = 0;
  renderArchiveFilters();
  renderArchivePage(false);
  if (archiveOpen && !archiveExpander.dataset.transitioning) {
    archiveExpander.style.height = "auto";
  }
}

const FILE_FOLD_SVG =
  '<svg class="file-fold" viewBox="0 0 36 36" aria-hidden="true">' +
    '<path class="file-fold-shadow" d="M 8 2.5 C 10 3.5 10.5 5 10.5 8 L 10.5 20 Q 10.5 26 16.5 26 L 28.5 26 C 31.5 26 33 26.8 34 28.5" />' +
    '<path class="file-fold-flap" d="M 5 0.5 Q 9.5 0.5 12.5 3.5 L 32.5 23.5 Q 35.5 26.5 35.5 31 C 35.5 27.2 33.5 25.5 29.5 25.5 L 17 25.5 Q 10.5 25.5 10.5 19 L 10.5 6.5 C 10.5 2.5 8.8 0.5 5 0.5 Z" />' +
    '<path class="file-fold-edge" d="M 0 0.5 L 5 0.5 Q 9.5 0.5 12.5 3.5 L 32.5 23.5 Q 35.5 26.5 35.5 31 L 35.5 36" />' +
  '</svg>';

function createFile(project, index) {
  const file = document.createElement("button");
  file.type = "button";
  file.className = "archive-file";
  file.dataset.fileIndex = String(index);
  const isSelected = index === archiveSelected;
  file.setAttribute(
    "aria-label",
    project.title + "，" + (project.category || "") + "，" + (project.year || "") +
    (isSelected ? "，再次点击打开项目详情" : "，点击查看快速预览")
  );
  file.setAttribute("aria-current", isSelected ? "true" : "false");
  file.style.setProperty("--tone-a", project.palette[0]);
  file.style.setProperty("--tone-b", project.palette[1]);
  file.style.setProperty("--tone-ambient", project.ambient || project.palette[2]);
  const thumbSrc = project.thumbnail || "";
  const image = thumbSrc
    ? '<img src="' + escapeHTML(thumbSrc) + '" alt="' + escapeHTML(project.thumbnailAlt || "") + '" loading="lazy">'
    : "";
  const featuredBadge = project.featured ? '<span class="file-featured-mark">精选</span>' : "";
  const metaParts = [project.category, project.year].filter(Boolean).join(" · ");
  file.innerHTML =
    '<span class="file-sheet">' +
      FILE_FOLD_SVG +
      '<span class="file-sheet-top"><span class="file-number">' + number(index + 1) + '</span>' + featuredBadge + '</span>' +
      '<span class="file-art ' + (thumbSrc ? "" : "file-art--concept") + '">' + image + '</span>' +
    '</span>' +
    '<span class="file-title">' + escapeHTML(project.title) + '</span>' +
    (metaParts ? '<span class="file-meta">' + escapeHTML(metaParts) + '</span>' : "");
  return file;
}

function archivePageSize() {
  return innerWidth <= 760 ? 4 : 6;
}

function updateArchivePreview() {
  const filtered = getFilteredArchiveProjects();
  const project = filtered[archiveSelected];
  if (!project) {
    archivePreview.innerHTML = '<p class="archive-empty">当前分类暂无可展示项目。</p>';
    delete archivePreview.dataset.previewDetail;
    archivePreview.removeAttribute("role");
    archivePreview.removeAttribute("tabindex");
    archivePreview.setAttribute("aria-label", "当前项目快速预览");
    return;
  }
  const previewSrc = project.previewImage || "";
  const image = previewSrc
    ? '<img src="' + escapeHTML(previewSrc) + '" alt="' + escapeHTML(project.previewImageAlt || project.title) + '" loading="lazy">'
    : '<span class="preview-placeholder">PROJECT ARCHIVE<br>案例整理中</span>';
  const metaLeft = [project.category, project.year].filter(Boolean).join(" · ");
  const metaRight = (project.featured ? "精选作品 · " : "") + number(archiveSelected + 1) + " / " + number(filtered.length);
  const previewAction = '<span class="preview-cta">' + (project.detailReady && project.detailHref ? "查看完整案例 " : "查看项目概览 ") + icon("right") + "</span>";
  const specRows = [
    ["项目背景", project.background],
    ["个人职责", project.role],
    ["核心贡献", project.contribution]
  ].filter(([, value]) => Boolean(value)).map(([label, value]) =>
    '<div class="preview-spec"><dt>' + escapeHTML(label) + '</dt><dd>' + escapeHTML(value) + '</dd></div>'
  ).join("");
  archivePreview.innerHTML =
    '<div class="preview-image ' + (previewSrc ? "" : "preview-image--concept") + '" style="--tone-a:' + project.palette[0] + ';--tone-b:' + project.palette[1] + '">' + image + '</div>' +
    '<div class="preview-meta"><span>' + escapeHTML(metaLeft) + '</span><span>' + escapeHTML(metaRight) + '</span></div>' +
    '<h3 class="preview-title">' + escapeHTML(project.title) + '</h3>' +
    '<dl class="preview-specs">' + specRows + '</dl>' +
    '<div class="preview-foot"><span class="preview-status">' + escapeHTML(project.status) + '</span>' + previewAction + '</div>';
  archivePreview.dataset.previewDetail = "true";
  archivePreview.setAttribute("role", "button");
  archivePreview.tabIndex = 0;
  archivePreview.setAttribute("aria-label", project.title + "，点击查看完整案例");
  saved();
}

function renderArchivePage(focusSelected = false) {
  const filtered = getFilteredArchiveProjects();
  const pageSize = archivePageSize();
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  archivePage = clamp(archivePage, 0, pageCount - 1);
  const start = archivePage * pageSize;
  if (filtered.length && (archiveSelected < start || archiveSelected >= Math.min(start + pageSize, filtered.length))) archiveSelected = start;
  if (!filtered.length) archiveSelected = 0;

  const headingCount = $("[data-files-heading-count]");
  if (headingCount) {
    headingCount.textContent = activeArchiveCategory === ALL_CATEGORY
      ? number(filtered.length) + " FILES"
      : number(filtered.length) + " / " + number(archiveAllProjects.length) + " FILES";
  }

  archiveGrid.replaceChildren();
  const pageProjects = filtered.slice(start, start + pageSize);
  if (!pageProjects.length) {
    const empty = document.createElement("p");
    empty.className = "archive-empty";
    empty.textContent = "当前分类暂无可展示项目。";
    archiveGrid.append(empty);
  } else {
    pageProjects.forEach((project, pageIndex) => {
      const file = createFile(project, start + pageIndex);
      file.setAttribute("aria-current", start + pageIndex === archiveSelected ? "true" : "false");
      archiveGrid.append(file);
    });
    if (pageCount > 1 && pageProjects.length < pageSize) {
      const missing = pageSize - pageProjects.length;
      for (let i = 0; i < missing; i++) {
        const spacer = document.createElement("span");
        spacer.className = "archive-file archive-file--spacer";
        spacer.setAttribute("aria-hidden", "true");
        spacer.innerHTML = '<span class="file-sheet"></span><span class="file-title">&nbsp;</span><span class="file-meta">&nbsp;</span>';
        archiveGrid.append(spacer);
      }
    }
  }
  const paginationEl = $("[data-archive-pagination]");
  if (paginationEl) paginationEl.hidden = pageCount <= 1;
  $("[data-page-label]").textContent = number(archivePage + 1) + " / " + number(pageCount);
  $$(".page-button").forEach((button) => {
    const direction = Number(button.dataset.page);
    button.disabled = pageCount <= 1 || (direction < 0 ? archivePage === 0 : archivePage === pageCount - 1);
    button.innerHTML = icon(direction < 0 ? "left" : "right");
  });
  updateArchivePreview();
  saved();
  if (focusSelected) archiveGrid.querySelector('[data-file-index="' + archiveSelected + '"]')?.focus({ preventScroll: true });
}

function setFolderButtons(expanded) {
  $$("[data-archive-toggle]").forEach((button) => {
    button.setAttribute("aria-expanded", expanded ? "true" : "false");
    button.setAttribute("aria-label", expanded ? "收起全部项目档案" : "打开全部项目档案");
  });
  $("[data-archive-open]").setAttribute("aria-expanded", expanded ? "true" : "false");
}

function archiveIsMeaningfullyVisible() {
  const rect = archive.getBoundingClientRect();
  const visibleHeight = Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0));
  const visibleRatio = rect.height > 0 ? visibleHeight / rect.height : 0;
  return visibleRatio >= .65 && visibleHeight >= innerHeight * .25;
}

function refreshArchiveVisibility() {
  archiveVisible = archiveIsMeaningfullyVisible();
  syncAutoplay();
}

function beginHeightTransition(open) {
  const token = ++archiveTransitionToken;
  if (archiveScrollAnchors === null) {
    archiveScrollAnchors = {
      html: document.documentElement.style.overflowAnchor,
      body: document.body.style.overflowAnchor
    };
  }
  document.documentElement.style.overflowAnchor = "none";
  document.body.style.overflowAnchor = "none";
  const currentHeight = archiveExpander.getBoundingClientRect().height;
  const collapsedCurrentHeight = archiveCollapsed.getBoundingClientRect().height;
  archiveExpander.classList.add("is-open");
  archiveExpander.style.visibility = "visible";
  archiveExpander.style.height = currentHeight + "px";
  archiveExpander.dataset.transitioning = "true";
  archiveExpanded.setAttribute("aria-hidden", open ? "false" : "true");
  if (open) archiveExpanded.inert = false;
  else archiveExpanded.inert = true;
  archiveFolderVisual.setAttribute("aria-hidden", open ? "false" : "true");
  archiveFolderVisual.inert = !open;
  archiveCollapsed.style.removeProperty("height");
  archiveCollapsed.style.removeProperty("min-height");
  archiveCollapsed.style.removeProperty("visibility");
  const collapsedNaturalHeight = archiveCollapsed.getBoundingClientRect().height;
  archiveCollapsed.style.height = collapsedCurrentHeight + "px";
  archiveCollapsed.style.minHeight = "0px";
  archiveCollapsed.style.overflow = "hidden";
  archiveCollapsed.style.visibility = "visible";
  archiveCollapsed.style.transition = "height 520ms cubic-bezier(.22,.61,.36,1), opacity 220ms ease, transform 520ms cubic-bezier(.22,.61,.36,1)";
  archiveCollapsed.style.opacity = open ? "0" : "1";
  archiveCollapsed.style.transform = open ? "translateY(-10px)" : "translateY(0)";
  archiveExpander.getBoundingClientRect();
  requestAnimationFrame(() => {
    if (token !== archiveTransitionToken) return;
    if (open) {
      archiveCollapsed.style.height = "0px";
      archiveExpander.style.height = archiveExpanded.scrollHeight + "px";
    } else {
      archiveCollapsed.style.height = collapsedNaturalHeight + "px";
      archiveExpander.style.height = "0px";
    }
  });
  const duration = open ? 540 : 540;
  setTimeout(() => {
    if (token !== archiveTransitionToken) return;
    if (open) {
      archiveCollapsed.style.height = "0px";
      archiveCollapsed.style.opacity = "0";
      archiveCollapsed.style.visibility = "hidden";
      archiveExpander.style.height = "auto";
      delete archiveExpander.dataset.transitioning;
      if (archiveOpen) archiveGrid.querySelector('[data-file-index="' + archiveSelected + '"]')?.focus({ preventScroll: true });
    } else {
      archiveExpander.classList.remove("is-open");
      archiveExpander.style.height = "0px";
      archiveExpander.style.visibility = "hidden";
      delete archiveExpander.dataset.transitioning;
      archiveFolderVisual.setAttribute("aria-hidden", "true");
      archiveFolderVisual.inert = true;
      archiveCollapsed.style.removeProperty("height");
      archiveCollapsed.style.removeProperty("min-height");
      archiveCollapsed.style.removeProperty("overflow");
      archiveCollapsed.style.removeProperty("transition");
      archiveCollapsed.style.removeProperty("opacity");
      archiveCollapsed.style.removeProperty("transform");
      archiveCollapsed.style.removeProperty("visibility");
      setFolderButtons(false);
    }
    if (archiveScrollAnchors.html) document.documentElement.style.overflowAnchor = archiveScrollAnchors.html;
    else document.documentElement.style.removeProperty("overflow-anchor");
    if (archiveScrollAnchors.body) document.body.style.overflowAnchor = archiveScrollAnchors.body;
    else document.body.style.removeProperty("overflow-anchor");
    archiveScrollAnchors = null;
    requestAnimationFrame(() => requestAnimationFrame(refreshArchiveVisibility));
  }, duration);
}

function openArchive() {
  if (archiveOpen) return;
  archiveOpen = true;
  archive.dataset.open = "true";
  setFolderButtons(true);
  const pageSize = archivePageSize();
  archivePage = Math.floor(archiveSelected / pageSize);
  renderArchivePage(false);
  beginHeightTransition(true);
  syncAutoplay();
}

function closeArchive() {
  if (!archiveOpen) return;
  archiveOpen = false;
  archive.dataset.open = "false";
  setFolderButtons(false);
  beginHeightTransition(false);
  syncAutoplay();
  $("[data-archive-open]").focus({ preventScroll: true });
}

function changeArchivePage(direction) {
  const filtered = getFilteredArchiveProjects();
  const pageSize = archivePageSize();
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const nextPage = clamp(archivePage + direction, 0, pageCount - 1);
  if (nextPage === archivePage) return;
  archivePage = nextPage;
  archiveSelected = Math.min(archivePage * pageSize, Math.max(0, filtered.length - 1));
  renderArchivePage(true);
}

function handleArchiveClick(event) {
  const filterBtn = event.target.closest("[data-archive-filter]");
  if (filterBtn) {
    setArchiveCategory(filterBtn.dataset.archiveFilter);
    return;
  }
  if (event.target.closest("[data-preview-detail]")) {
    const filtered = getFilteredArchiveProjects();
    openProjectDetail(filtered[archiveSelected]);
    return;
  }
  const file = event.target.closest("[data-file-index]");
  if (file) {
    const clickedIndex = Number(file.dataset.fileIndex);
    const filtered = getFilteredArchiveProjects();
    if (clickedIndex === archiveSelected && filtered[clickedIndex]) {
      openProjectDetail(filtered[clickedIndex]);
      return;
    }
    archiveSelected = clickedIndex;
    renderArchivePage(true);
    return;
  }
  const pageButton = event.target.closest("[data-page]");
  if (pageButton && !pageButton.disabled) changeArchivePage(Number(pageButton.dataset.page));
  if (event.target.closest("[data-archive-toggle], [data-archive-open]")) archiveOpen ? closeArchive() : openArchive();
  if (event.target.closest("[data-archive-close]")) closeArchive();
}

function handleArchiveKeys(event) {
  if (!archiveOpen) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeArchive();
    return;
  }
  if (event.key === "Enter" || event.key === " ") {
    const file = event.target.closest("[data-file-index]");
    if (!file) return;
    event.preventDefault();
    file.click();
    return;
  }
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
  const files = $$("[data-file-index]", archiveGrid);
  const current = files.indexOf(document.activeElement);
  if (current < 0) return;
  event.preventDefault();
  const next = current + (event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1);
  if (files[next]) files[next].focus();
}

function resetHoverTarget() {
  hoverCard = null;
}

function schedulePosterHover(card) {
  if (!finePointer.matches || !entryIsReady() || dragging) return;
  const distance = Number(card.dataset.distance);
  if (!distance || Math.abs(distance) > 2) return;
  resetHoverTarget();
  hoverCard = card;
  if (hoverFired) return;
  // Keep hover responsive; the source-specific CSS transition softens the slide.
  hoverFired = true;
  hoverTriggeredCard = card;
  stepRingByDelta(distance, "hover");
}

function onPosterPointerEnter(event) {
  if (!finePointer.matches || event.pointerType === "touch" || !entryIsReady() || dragging || hoverFired) return;
  schedulePosterHover(event.currentTarget);
}

function onPosterPointerMove(event) {
  if (!finePointer.matches || event.pointerType === "touch" || !entryIsReady() || dragging) return;
  const card = event.currentTarget;
  const distance = Number(card.dataset.distance);
  if (!distance || Math.abs(distance) > 2) return;
  if (hoverFired) {
    // Only real pointer movement can re-arm hover; CSS-driven card motion cannot.
    if (card === hoverTriggeredCard) return;
    hoverFired = false;
    hoverTriggeredCard = null;
  }
  if (hoverCard !== card) schedulePosterHover(card);
}

function entryIsReady() { return entryState === "ready"; }

function onPosterPointerLeave(event) {
  if (hoverCard === event.currentTarget) resetHoverTarget();
}

function setDragOffset(value) {
  dragOffset = value;
  posterTrack.style.setProperty("--drag-offset", value + "px");
}

function pointerDown(event) {
  if (!entryIsReady() || !carouselProjects.length || event.button !== undefined && event.button !== 0) return;
  if (event.target.closest(".carousel-arrow, .play-toggle, a")) return;
  dragging = true;
  dragActive = false;
  pointerCaptured = false;
  lastDragResult = { phase: "down", x: event.clientX, button: event.button };
  dragStartX = event.clientX;
  dragStartY = event.clientY;
  setDragOffset(0);
  resetHoverTarget();
  syncAutoplay();
}

function pointerMove(event) {
  if (!dragging) return;
  const dx = event.clientX - dragStartX;
  const dy = event.clientY - dragStartY;
  if (!dragActive && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.15) {
    dragActive = true;
    posterTrack.classList.add("is-dragging");
    try {
      carouselWindow.setPointerCapture?.(event.pointerId);
      pointerCaptured = true;
    } catch (_) {}
  }
  if (dragActive) {
    if (event.cancelable) event.preventDefault();
    setDragOffset(dx);
  }
}

function pointerUp(event) {
  if (!dragging) return;
  const dx = event.clientX - dragStartX;
  const didDrag = dragActive && Math.abs(dx) > 48;
  lastDragResult = { phase: "up", dx, didDrag, dragActive, clientX: event.clientX, startX: dragStartX, button: event.button };
  dragging = false;
  dragActive = false;
  posterTrack.classList.remove("is-dragging");
  setDragOffset(0);
  if (pointerCaptured) {
    pointerCaptured = false;
    try { carouselWindow.releasePointerCapture?.(event.pointerId); } catch (_) {}
  }
  if (didDrag) {
    hoverFired = true;
    hoverTriggeredCard = null;
    suppressClick = true;
    stepRingByDelta(dx < 0 ? 1 : -1, "drag");
    setTimeout(() => { suppressClick = false; }, 420);
  } else {
    setTemporaryInteraction(850);
  }
  syncAutoplay();
}

function onWheel(event) {
  if (!entryIsReady() || Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.2 || Math.abs(event.deltaX) < 14) return;
  event.preventDefault();
  if (wheelLock) return;
  wheelLock = true;
  clearTimeout(wheelUnlockTimer);
  wheelUnlockTimer = setTimeout(() => { wheelLock = false; }, 470);
  stepRingByDelta(event.deltaX > 0 ? 1 : -1, "trackpad");
}

function installCarouselEvents() {
  $$("[data-step]").forEach((button) => {
    button.innerHTML = icon(Number(button.dataset.step) < 0 ? "left" : "right");
    button.addEventListener("click", () => stepRingByDelta(Number(button.dataset.step), "arrow"));
  });
  $$(".poster", posterTrack).forEach((card) => {
    card.addEventListener("click", (event) => {
      if (suppressClick) {
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
        return;
      }
      const distance = Number(card.dataset.distance);
      const index = Number(card.dataset.projectIndex);
      const project = carouselProjects[index];
      if (distance !== 0) {
        stepRingByDelta(distance, "card");
        return;
      }
      openProjectDetail(project);
    });
  });
  archivePreview.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && archivePreview.dataset.previewDetail) {
      event.preventDefault();
      const filtered = getFilteredArchiveProjects();
      openProjectDetail(filtered[archiveSelected]);
    }
  });
  carouselWindow.addEventListener("pointerdown", pointerDown);
  carouselWindow.addEventListener("pointermove", pointerMove, { passive: false });
  carouselWindow.addEventListener("pointerup", pointerUp);
  carouselWindow.addEventListener("pointercancel", pointerUp);
  carouselWindow.addEventListener("wheel", onWheel, { passive: false });
  stageContent.addEventListener("mouseenter", (event) => {
    if (!finePointer.matches || event.pointerType === "touch") return;
    pointerInside = true;
    syncAutoplay();
  });
  stageContent.addEventListener("mouseleave", () => {
    pointerInside = false;
    hoverFired = false;
    hoverTriggeredCard = null;
    resetHoverTarget();
    syncAutoplay();
  });
  stageContent.addEventListener("focusin", () => {
    keyboardFocusInside = true;
    syncAutoplay();
  });
  stageContent.addEventListener("focusout", (event) => {
    if (!stageContent.contains(event.relatedTarget)) {
      keyboardFocusInside = false;
      syncAutoplay();
    }
  });
  stageContent.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches("input, textarea, select")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      stepRingByDelta(event.key === "ArrowRight" ? 1 : -1, "keyboard");
    }
  });
  playButton.addEventListener("click", () => {
    userPaused = !userPaused;
    syncAutoplay();
  });
  const activeTitleEl = $("[data-active-title]");
  if (activeTitleEl) {
    activeTitleEl.style.cursor = "pointer";
    activeTitleEl.addEventListener("click", () => {
      if (entryIsReady() && carouselProjects[activeIndex]) openProjectDetail(carouselProjects[activeIndex]);
    });
  }
}

function initializeObservers() {
  if ("ResizeObserver" in window) {
    geometryObserver = new ResizeObserver(() => setScrollGeometry());
    geometryObserver.observe(stickyStage);
    const archiveVisibilityObserver = new ResizeObserver(refreshArchiveVisibility);
    archiveVisibilityObserver.observe(archive);
  }
  if ("IntersectionObserver" in window) {
    const stageObserver = new IntersectionObserver((entries) => {
      observerStageVisible = Boolean(entries[0] && entries[0].isIntersecting && entries[0].intersectionRatio >= .7);
      syncAutoplay();
    }, { threshold: [.69, .7, .71] });
    stageObserver.observe(carouselWindow);
    const archiveObserver = new IntersectionObserver(() => {
      // A compact mobile archive row can be fully visible while the carousel
      // is still the primary scene. Do not treat that as archive browsing.
      refreshArchiveVisibility();
    }, { threshold: [.01, .65] });
    archiveObserver.observe(archive);
  } else {
    observerStageVisible = true;
  }
  document.addEventListener("visibilitychange", syncAutoplay);
  reducedMotion.addEventListener?.("change", () => {
    if (reducedMotion.matches) {
      userPaused = false;
      currentProgress = 1;
    }
    setScrollGeometry();
    syncAutoplay();
  });
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      setScrollGeometry();
      updatePosterPositions();
      if (archiveOpen) archiveExpander.style.height = "auto";
      renderArchivePage(false);
      refreshArchiveVisibility();
    }, 80);
  }, { passive: true });
  window.addEventListener("scroll", requestEntranceUpdate, { passive: true });
  window.visualViewport?.addEventListener("resize", setScrollGeometry, { passive: true });
}

function setInitialArchiveState() {
  renderArchiveFilters();
  renderArchivePage(false);
  setFolderButtons(false);
  archive.dataset.open = "false";
  archiveExpander.style.height = "0px";
  archiveFolderVisual.setAttribute("aria-hidden", "true");
  archiveFolderVisual.inert = true;
}

function init() {
  mountProjects();
  updateActiveCopy();
  installCarouselEvents();
  archive.addEventListener("click", handleArchiveClick);
  archiveExpanded.addEventListener("keydown", handleArchiveKeys);
  setInitialArchiveState();
  initializeObservers();
  requestAnimationFrame(() => {
    setScrollGeometry();
    requestEntranceUpdate();
  });
}

window.__CASE_STUDIES_V59__ = {
  projectCount: () => carouselProjects.length,
  featuredCount: () => carouselProjects.length,
  archiveCount: () => archiveAllProjects.length,
  filteredArchiveCount: () => getFilteredArchiveProjects().length,
  state: () => ({
    activeIndex,
    archivePage,
    archiveSelected,
    archiveOpen,
    activeArchiveCategory,
    progress: currentProgress,
    entryState,
    stageMode,
    scrollStart,
    scrollTravel,
    browseHold,
    autoplayRunning: Boolean(autoFrame),
    userPaused,
    stageVisible: observerStageVisible,
    archiveVisible,
    pointerInside,
    dragging,
    dragActive,
    dragOffset,
    lastDragResult,
    pageSize: archivePageSize(),
    scrollY: window.scrollY,
    interactionCooling
  }),
  goTo: (index) => changeActive(index, "qa"),
  setProgress: (progress) => {
    const target = scrollStart + scrollTravel * clamp(progress, 0, 1);
    window.scrollTo({ top: target, behavior: "instant" });
    updateEntrance();
  },
  toggleArchive: () => archiveOpen ? closeArchive() : openArchive(),
  setArchiveCategory: (category) => setArchiveCategory(category),
  selectArchive: (index) => {
    const filtered = getFilteredArchiveProjects();
    archiveSelected = clamp(index, 0, Math.max(0, filtered.length - 1));
    archivePage = Math.floor(archiveSelected / archivePageSize());
    renderArchivePage(false);
  },
  page: (direction) => changeArchivePage(direction),
  pause: (value) => { userPaused = Boolean(value); syncAutoplay(); },
  canAutoplay
};

init();
