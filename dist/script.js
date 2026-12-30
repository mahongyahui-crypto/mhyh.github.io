import { initHeroLens } from './modules/hero-lens.js?v=20261225-mobile-peek-4';
import { initExperience } from './modules/experience.js?v=experience-hover-20261117-1';
import { initReveal } from './modules/reveal.js';
import { trackEvent } from './modules/analytics.js?v=analytics-contract-20261119-1';
import { chevronIcon, hydrateChevronIcons } from './modules/chevron-icon.js?v=arrow-icons-20261130-1';

let jobFitEnginePromise = null;
const loadJobFitEngine = () => {
  if (!jobFitEnginePromise) {
    jobFitEnginePromise = import('./modules/job-fit-engine.js?v=20261216-v59.80');
  }
  return jobFitEnginePromise;
};

let caseLibraryPromise = null;
const loadCaseLibrary = () => {
  if (!caseLibraryPromise) {
    caseLibraryPromise = import('./data/projects.js').then((mod) => mod.CASE_LIBRARY);
  }
  return caseLibraryPromise;
};

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
hydrateChevronIcons(document);


const jdInput = $('#jdInput');
const analyzeBtn = $('#analyzeBtn');
const analyzeButtonLabel = $('#analyzeButtonLabel');
const jdError = $('#jdError');
const matchResult = $('#matchResult');
const scoreRing = $('#scoreRing');
const scoreValue = $('#scoreValue');
const scoreTitle = $('#scoreTitle');
const scoreDesc = $('#scoreDesc');
const scoreStatus = $('#scoreStatus');
const scoreCompare = $('#scoreCompare');
const radarChart = $('#radarChart');
const dimensionCards = $('#dimensionCards');
const matchedSkills = $('#matchedSkills');
const gapSkills = $('#gapSkills');
const unknownSkills = $('#unknownSkills');
const bonusSkills = $('#bonusSkills');
const evidenceList = $('#evidenceList');
const evidenceDrawer = $('#evidenceDrawer');
const evidenceAllList = $('#evidenceAllList');
const evidenceDetails = $('#evidenceDetails');
const evidenceCount = $('#evidenceCount');
const gapExtraDetails = $('#gapExtraDetails');
const gapExtraCount = $('#gapExtraCount');
const gapGroupUnmet = $('#gapGroupUnmet');
const gapGroupPending = $('#gapGroupPending');
const gapGroupMatched = $('#gapGroupMatched');
const gapGroupBonus = $('#gapGroupBonus');
const jdTrace = $('#jdTrace');
const resumeTrace = $('#resumeTrace');
const jdTraceCount = $('#jdTraceCount');
const resumeTraceCount = $('#resumeTraceCount');
const resultTip = $('#resultTip');
const resultTipBox = $('#resultTipBox');
const resultRisk = $('#resultRisk');
const resultRiskBox = $('#resultRiskBox');
const hardGateSummary = $('#hardGateSummary');
const hardGateNote = $('#hardGateNote');
const hardGateList = $('#hardGateList');
const interviewQuestions = $('#interviewQuestions');
let lastAnalyzedJD = '';


// V3 rendering helpers. The legacy implementation above remains inert; all new
// reports come from the isolated deterministic engine in job-fit-engine.js.
function dimensionToneV3(score) {
  if (score === null || typeof score === 'undefined') return 'pending';
  return score >= 80 ? 'high' : score >= 60 ? 'mid' : score >= 40 ? 'caution' : 'reject';
}

function dimensionStatusV3(dimension) {
  if (!dimension.applicable) return '未识别（不参与）';
  if (dimension.unmet?.length) return '明确不满足';
  if (dimension.unknown?.length) return '待核实';
  return dimension.score >= 80 ? '较强支持' : dimension.score >= 60 ? '部分支持' : '支持较少';
}

function dimensionSignalV3(dimension) {
  return dimension.unmet?.[0] || dimension.unknown?.[0] || dimension.highlights?.[0] || dimension.note || '当前没有可比对的明确要点';
}

function resultLevelV3(score) {
  if (score === null || typeof score === 'undefined') return { label: '暂无足够结论', tone: 'uncertain' };
  if (score >= 80) return { label: '优先沟通', tone: 'high' };
  if (score >= 60) return { label: '可沟通评估', tone: 'mid' };
  if (score >= 40) return { label: '谨慎核验', tone: 'caution' };
  return { label: '当前交集偏少', tone: 'reject' };
}

function resultCopyV3(result) {
  const topGap = result.unmetItems[0] || result.unknownItems[0];
  if (result.score === null) return { title: '暂不生成综合百分比。', desc: '当前 JD 没有足够的有效必备要求，先补充岗位职责、技能或任职条件原文。' };
  if (result.blocked) return { title: '存在书面硬性条件不满足。', desc: `综合支持率仍只反映已识别要求，不能替代门槛判断；优先核对${topGap || '硬性条件'}。` };
  if (result.score >= 80) return { title: '真实经历有较清晰交集。', desc: topGap ? `当前资料覆盖了较多显性要求，但仍需核对${topGap}。` : '当前已识别的必备要求均有资料支持，仍建议查看逐项证据。' };
  if (result.score >= 60) return { title: '存在可沟通的能力交集。', desc: `当前资料覆盖部分显性要求，建议优先核对${topGap || '项目深度和任职条件'}。` };
  if (result.score >= 40) return { title: '有部分交集，需要补证据。', desc: `当前支持率有限，建议先核对${topGap || '核心技能和项目责任边界'}。` };
  return { title: '当前资料交集偏少。', desc: `当前已确认履历支持有限，优先核对${topGap || '岗位核心要求'}；未记录不等于不会。` };
}

function escapeHTML(value) {
  return String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

async function getV3MatchResult(jd) {
  const { analyzeJobDescription } = await loadJobFitEngine();
  return analyzeJobDescription(jd);
}

function radarPoint(cx, cy, radius, index, total, value = 100) {
  const angle = -Math.PI / 2 + (Math.PI * 2 * index) / total;
  const distance = radius * (value / 100);
  return `${(cx + Math.cos(angle) * distance).toFixed(1)},${(cy + Math.sin(angle) * distance).toFixed(1)}`;
}

function renderRadar(dimensions) {
  const cx = 150;
  const cy = 150;
  const radius = 78;
  const total = dimensions.length;
  const grid = [25, 50, 75, 100].map((level) => `<polygon points="${dimensions.map((_, index) => radarPoint(cx, cy, radius, index, total, level)).join(' ')}" />`).join('');
  const axes = dimensions.map((_, index) => `<line x1="${cx}" y1="${cy}" x2="${radarPoint(cx, cy, radius, index, total).split(',')[0]}" y2="${radarPoint(cx, cy, radius, index, total).split(',')[1]}" />`).join('');
  const labels = dimensions.map((dimension, index) => {
    const point = radarPoint(cx, cy, radius + 34, index, total).split(',');
    const x = Number(point[0]);
    const y = Number(point[1]);
    const anchor = x < cx - 5 ? 'end' : x > cx + 5 ? 'start' : 'middle';
    const isNa = dimension.score === null || typeof dimension.score === 'undefined';
    const scoreText = isNa ? '未提及' : String(dimension.score);
    const labelY = y < cy - 60 ? y - 6 : y > cy + 50 ? y + 4 : y - 4;
    return `<text x="${x.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="${anchor}"><tspan class="radar-label-name">${escapeHTML(dimension.shortLabel || dimension.label)}</tspan><tspan x="${x.toFixed(1)}" dy="15" class="radar-label-score${isNa ? ' is-na' : ''}">${escapeHTML(scoreText)}</tspan></text>`;
  }).join('');
  const data = dimensions.map((dimension, index) => radarPoint(cx, cy, radius, index, total, dimension.score ?? 0)).join(' ');
  const dots = dimensions.map((dimension, index) => {
    const point = radarPoint(cx, cy, radius, index, total, dimension.score ?? 0).split(',');
    return dimension.score === null ? '' : `<circle cx="${point[0]}" cy="${point[1]}" r="4.2" />`;
  }).join('');
  return `<g class="radar-grid">${grid}</g><g class="radar-axes">${axes}</g><polygon class="radar-data" points="${data}" />${dots}<g class="radar-labels">${labels}</g>`;
}

function renderDimensionCards(dimensions) {
  return dimensions.map((dimension) => {
    const level = dimensionToneV3(dimension.score);
    const contribution = dimension.applicable && dimension.score !== null ? (dimension.score * dimension.weight / 100).toFixed(1).replace('.0', '') : '—';
    const pendingClass = dimension.unknown?.length || !dimension.applicable ? ' dimension-pending' : '';
    const score = dimension.score === null ? '—' : dimension.score;
    const width = dimension.score === null ? 0 : dimension.score;
    return `<article class="dimension-card dimension-${level}${pendingClass}"><div class="dimension-card-top"><b>${escapeHTML(dimension.label)}</b><span>权重 ${dimension.weight}%</span></div><div class="dimension-score-row"><strong>${score}</strong><em>${escapeHTML(dimensionStatusV3(dimension))}</em></div><div class="dimension-bar"><i style="width:${width}%"></i></div><p>${escapeHTML(dimensionSignalV3(dimension))}</p><small class="dimension-contribution">计入总分 ${contribution} 分</small></article>`;
  }).join('');
}

let activeTraceRequirements = [];

function stripLeadingBullet(value) {
  return String(value || '').replace(/^\s*(?:\d+[.、)）]|[•·\-—*])\s*/, '').trim();
}

function renderTraceDetailMarkup(requirement) {
  if (!requirement) return '<p class="trace-empty">请选择左侧任意一条 JD 要求查看对应证据。</p>';
  const titleText = requirement.normalized_requirement || requirement.original_text;
  const sourceText = requirement.source_text || requirement.source_texts?.[0] || requirement.original_text;
  const cleanedSource = stripLeadingBullet(sourceText).replace(/^(?:工作地点|相关经验|合作形式|学历条件)[:：\s]*/, '');
  const cleanedTitle = stripLeadingBullet(titleText).replace(/^(?:工作地点|相关经验|合作形式|学历条件)[:：\s]*/, '');
  const showSource = cleanedSource && normalize(cleanedSource) !== normalize(cleanedTitle);
  const evidenceListRecords = requirement.evidence || [];
  const explanationText = requirement.status === 'supported' && evidenceListRecords.length > 2
    ? `当前履历与作品集资料库中，有 ${evidenceListRecords.length} 项真实经历可直接支持该要求：`
    : requirement.explanation;
  const evidenceMarkup = evidenceListRecords.length
    ? evidenceListRecords.map((record) => `<article class="trace-evidence"><div class="trace-evidence-head"><b>${escapeHTML(record.project_name)}</b>${record.portfolio_status === 'linked' && record.portfolio_reference ? `<button class="evidence-portfolio-trigger" type="button" data-project="${escapeHTML(record.portfolio_reference)}">查看相关作品 ${chevronIcon('right')}</button>` : ''}</div><span>${escapeHTML(record.work_content)}</span></article>`).join('')
    : '<span class="trace-empty">当前资料未记录直接对应的项目证据。</span>';
  return `<div class="trace-detail-head"><h4>${escapeHTML(titleText)}</h4><span class="trace-status-tag is-${escapeHTML(requirement.status)}">${escapeHTML(requirement.status_label)}${requirement.priority ? ' · 优先' : ''}</span></div>${showSource ? `<small class="trace-source-inline">JD原文：${escapeHTML(sourceText)}</small>` : ''}<p class="trace-detail-explanation">${escapeHTML(explanationText)}</p><div class="trace-evidence-list">${evidenceMarkup}</div>`;
}

function renderTrace(result) {
  if (jdTrace) {
    jdTrace.innerHTML = result.dimensions.map((dimension) => {
      const score = dimension.score === null ? '不适用' : `${dimension.score} / 100`;
      return `<div class="trace-row"><b>${escapeHTML(dimension.label)}</b><span><strong>${score}</strong> · 有效权重 ${dimension.applicable ? `${dimension.weight}%（按适用维度归一化）` : '不参与'}<br />${escapeHTML(dimension.jd)}</span></div>`;
    }).join('');
  }
  if (resumeTrace) {
    const statusOrder = { unmet: 0, pending: 1, supported: 2 };
    activeTraceRequirements = [...result.requirements].sort((a, b) => (statusOrder[a.status] ?? 3) - (statusOrder[b.status] ?? 3));
    if (!activeTraceRequirements.length) {
      resumeTrace.innerHTML = '<p class="trace-empty">没有足够的有效 JD 要求可供逐项对照。</p>';
    } else {
      const listMarkup = activeTraceRequirements.map((requirement, index) => {
        const titleText = requirement.normalized_requirement || requirement.original_text;
        const active = index === 0;
        const indicator = requirement.status === 'supported'
          ? `<span class="trace-status-dot is-supported" title="${escapeHTML(requirement.status_label)}" aria-label="${escapeHTML(requirement.status_label)}"></span>`
          : `<span class="trace-status-tag is-${escapeHTML(requirement.status)}">${escapeHTML(requirement.status_label)}</span>`;
        return `<button class="trace-split-item${active ? ' is-active' : ''}" type="button" role="option" aria-selected="${active ? 'true' : 'false'}" data-trace-index="${index}"><span class="trace-split-title">${escapeHTML(titleText)}</span>${indicator}</button>`;
      }).join('');
      resumeTrace.innerHTML = `<div class="trace-split"><div class="trace-split-list" role="listbox" aria-label="JD 逐项要求列表">${listMarkup}</div><div class="trace-split-detail" id="traceSplitDetail" aria-live="polite">${renderTraceDetailMarkup(activeTraceRequirements[0])}</div></div>`;
    }
  }
  if (jdTraceCount) jdTraceCount.textContent = `${result.dimensions.length} 项`;
  if (resumeTraceCount) resumeTraceCount.textContent = `${result.requirements.length} 条对照`;
}

function evidenceCardMarkup(record) {
  return `<article class="evidence-item"><div class="evidence-item-head"><b>${escapeHTML(record.project_name)}</b><span>${escapeHTML(record.project_status)}</span></div><p>${escapeHTML(record.work_content)}</p><small>${escapeHTML(record.personal_role)}</small>${record.portfolio_status === 'linked' && record.portfolio_reference ? `<button class="evidence-portfolio-trigger" type="button" data-project="${escapeHTML(record.portfolio_reference)}">查看相关作品 ${chevronIcon('right')}</button>` : ''}</article>`;
}

function renderEvidenceCards(records) {
  return records.length
    ? records.map(evidenceCardMarkup).join('')
    : '<span class="gap-item">当前没有与 JD 直接对应的项目证据</span>';
}

function animateNumber(target, value) {
  if (value === null || typeof value === 'undefined') {
    target.textContent = '—';
    return;
  }
  const start = Number(target.textContent) || 0;
  const startTime = performance.now();
  const duration = 650;
  function tick(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    target.textContent = Math.round(start + (value - start) * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

async function renderMatchResult(jd, shouldScroll = true) {
  const result = await getV3MatchResult(jd);
  const copy = resultCopyV3(result);
  matchResult.classList.remove('is-hidden', 'is-ready');
  if (analyzeButtonLabel) analyzeButtonLabel.textContent = '重新匹配';
  if (jdError) {
    jdError.hidden = true;
    jdInput.removeAttribute('aria-invalid');
  }
  const level = resultLevelV3(result.score);
  const scoreTone = result.blocked ? 'reject' : level.tone;
  if (scoreDesc) scoreDesc.textContent = copy.desc;
  const scoreMeta = `支持 ${result.ratios.supported ?? '—'}% · 待核实 ${result.ratios.pending ?? '—'}% · 不满足 ${result.ratios.unmet ?? '—'}%`;
  if (scoreCompare) {
    scoreCompare.textContent = result.score === null
      ? `有效必备要求 ${result.validRequirementCount} 项 · 未生成综合百分比`
      : scoreMeta;
  }
  if (dimensionCards) dimensionCards.innerHTML = renderDimensionCards(result.dimensions);
  const cleanChip = (item) => String(item || '').replace(/\*\*(.*?)\*\*/g, '$1').replace(/__(.*?)__/g, '$1').replace(/`([^`]+)`/g, '$1').trim();
  if (matchedSkills) matchedSkills.innerHTML = result.matchedItems.length ? result.matchedItems.map((item) => `<span class="skill-chip">${escapeHTML(cleanChip(item))}</span>`).join('') : '<span class="signal-empty">暂未命中显性必备项</span>';
  if (gapSkills) gapSkills.innerHTML = result.unmetItems.map((item) => `<span class="gap-item">${escapeHTML(cleanChip(item))}</span>`).join('');
  if (unknownSkills) unknownSkills.innerHTML = result.unknownItems.map((item) => `<span class="gap-item is-unknown">${escapeHTML(cleanChip(item))}</span>`).join('');
  const bonusItems = [...result.bonusItems.map((item) => `已支持 · ${cleanChip(item)}`), ...result.bonusPendingItems.map((item) => `待核实 · ${cleanChip(item)}`)];
  if (bonusSkills) bonusSkills.innerHTML = bonusItems.map((item) => `<span class="skill-chip bonus-chip">${escapeHTML(item)}</span>`).join('');
  if (gapGroupUnmet) gapGroupUnmet.hidden = result.unmetItems.length === 0;
  if (gapGroupPending) gapGroupPending.hidden = result.unknownItems.length === 0;
  if (gapGroupMatched) gapGroupMatched.hidden = false;
  if (gapGroupBonus) gapGroupBonus.hidden = bonusItems.length === 0;
  const evidenceRecords = result.evidenceRecords || [];
  if (evidenceList) evidenceList.innerHTML = renderEvidenceCards(evidenceRecords);
  if (evidenceDrawer) {
    evidenceDrawer.hidden = evidenceRecords.length === 0;
    evidenceDrawer.open = false;
  }
  if (evidenceCount) evidenceCount.textContent = evidenceRecords.length ? `${evidenceRecords.length} 项` : '';
  if (evidenceAllList && evidenceDetails) {
    evidenceAllList.innerHTML = renderEvidenceCards(evidenceRecords);
    evidenceDetails.hidden = true;
  }
  if (gapExtraDetails) {
    const extraCount = result.matchedItems.length + bonusItems.length;
    gapExtraDetails.hidden = extraCount === 0;
    if (gapExtraCount) gapExtraCount.textContent = extraCount ? `${extraCount} 项` : '';
  }
  if (hardGateSummary && hardGateList) {
    const hardItems = result.hardGates.items;
    const allSupported = hardItems.length > 0 && hardItems.every((requirement) => requirement.status === 'supported');
    hardGateSummary.hidden = hardItems.length === 0 || allSupported;
    hardGateSummary.classList.toggle('is-all-passed', allSupported);
    if (hardGateNote) {
      hardGateNote.textContent = allSupported
        ? `已全部满足（${hardItems.length} 项）`
        : '存在未满足或待核实项，请单独核验';
    }
    hardGateList.innerHTML = allSupported
      ? hardItems.map((requirement) => `<span class="hard-gate-pill">${escapeHTML(cleanChip(requirement.normalized_requirement))}</span>`).join('')
      : hardItems.map((requirement) => `<div class="hard-gate-item is-${escapeHTML(requirement.status)}"><b>${escapeHTML(requirement.status_label)}</b><span>${escapeHTML(cleanChip(requirement.normalized_requirement))}</span><p>${escapeHTML(requirement.explanation)}</p></div>`).join('');
  }
  renderTrace(result);
  $$('.result-trace > details').forEach((details) => {
    details.open = false;
  });
  const topRisk = result.risks[0] || '';
  if (resultRiskBox) resultRiskBox.hidden = !topRisk;
  if (resultRisk) resultRisk.textContent = topRisk;
  const hasActionableTip = Boolean(result.blocked || result.unmetItems.length || result.dataGaps.length || result.interviewQuestions.length || result.score === null);
  if (resultTipBox) resultTipBox.hidden = !hasActionableTip;
  if (resultTip) {
    resultTip.textContent = result.blocked
      ? result.gateReasons[0]
      : result.unmetItems[0]
        ? `优先核对：${result.unmetItems[0]}。`
        : result.dataGaps[0]
          ? `优先补充：${result.dataGaps[0]}。`
          : result.score === null
            ? '有效要求过少，暂不生成综合百分比。'
            : '';
  }
  if (interviewQuestions) {
    interviewQuestions.innerHTML = result.interviewQuestions.length
      ? result.interviewQuestions.map((question) => `<li>${escapeHTML(question)}</li>`).join('')
      : '';
  }
  lastAnalyzedJD = jd;
  matchResult.dispatchEvent(new CustomEvent('portfolio:matched', {
    detail: {
      jd,
      localResult: result,
      localCopy: copy,
      localLevel: level,
      scoreTone,
      renderRadarSvg: (dims) => {
        if (radarChart) radarChart.innerHTML = renderRadar(dims);
      },
      renderScoreNumber: (val) => {
        if (scoreValue) animateNumber(scoreValue, val);
      }
    }
  }));
  trackEvent('jd_analysis_complete', { page_id: 'portfolio', section_id: 'match', valid_requirement_count: result.validRequirementCount, score_available: result.score !== null });
  window.requestAnimationFrame(() => matchResult.classList.add('is-ready'));
  if (shouldScroll) matchResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

async function analyzeJD() {
  const jd = jdInput.value.trim();
  if (!jd) {
    if (jdError) {
      jdError.textContent = '请先粘贴岗位描述，再开始匹配。';
      jdError.hidden = false;
      jdInput.setAttribute('aria-invalid', 'true');
    }
    showToast('先粘贴一段 JD，再来分析匹配度。');
    jdInput.focus();
    return;
  }
  if (jdError) {
    jdError.hidden = true;
    jdInput.removeAttribute('aria-invalid');
  }
  trackEvent('jd_analysis_start', { page_id: 'portfolio', section_id: 'match' });
  try {
    await renderMatchResult(jd);
  } catch (error) {
    trackEvent('jd_analysis_error', { page_id: 'portfolio', section_id: 'match', error_type: error?.name || 'unknown' });
    if (jdError) {
      jdError.textContent = '分析暂时失败，请检查岗位描述后重试。';
      jdError.hidden = false;
      jdInput.setAttribute('aria-invalid', 'true');
    }
    showToast('分析暂时失败，请稍后重试。');
    console.error(error);
  }
}

$('#match')?.addEventListener('pointerenter', () => { loadJobFitEngine(); }, { once: true, passive: true });
jdInput?.addEventListener('focus', () => { loadJobFitEngine(); }, { once: true });

jdInput?.addEventListener('input', () => {
  if (!jdError?.hidden) {
    jdError.hidden = true;
    jdInput.removeAttribute('aria-invalid');
  }
});

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

const contactFlipCard = $('#contactFlipCard');
const contactFront = $('#contactFront');
const contactBack = $('#contactBack');
const contactToggle = $('#contactToggle');
const contactBackButton = $('#contactBackButton');
const contactCopies = $$('.contact-copy');
const contactQrTrigger = $('#contactQrTrigger');
const contactQrDialog = $('#contactQrDialog');
const contactQrDialogClose = $('#contactQrDialogClose');
const contactDialog = $('#contactDialog');
const contactDialogClose = $('#contactDialogClose');
let contactFlipped = false;
let contactFocusFrame = 0;
let contactDialogReturnTarget = null;

const setContactFlipped = (flipped, { moveFocus = true } = {}) => {
  if (!contactFlipCard || !contactFront || !contactBack || !contactToggle) return;
  contactFlipped = Boolean(flipped);
  contactFlipCard.dataset.flipped = String(contactFlipped);
  contactFlipCard.classList.toggle('is-flipped', contactFlipped);
  contactToggle.setAttribute('aria-expanded', String(contactFlipped));
  contactFront.setAttribute('aria-hidden', String(contactFlipped));
  contactBack.setAttribute('aria-hidden', String(!contactFlipped));
  contactFront.inert = contactFlipped;
  contactBack.inert = !contactFlipped;
  if (!contactFlipped && contactQrDialog?.open) contactQrDialog.close();

  if (!moveFocus) return;
  window.cancelAnimationFrame(contactFocusFrame);
  contactFocusFrame = window.requestAnimationFrame(() => {
    const nextTarget = contactFlipped ? contactBackButton : contactToggle;
    nextTarget?.focus({ preventScroll: true });
  });
};

contactToggle?.addEventListener('click', () => setContactFlipped(true));
contactBackButton?.addEventListener('click', () => setContactFlipped(false));
const openContactDialog = (trigger = null) => {
  if (!contactDialog) return;
  contactDialogReturnTarget = trigger || document.activeElement;
  if (typeof contactDialog.showModal === 'function' && !contactDialog.open) contactDialog.showModal();
  else contactDialog.setAttribute('open', '');
  navContact?.setAttribute('aria-expanded', 'true');
  window.requestAnimationFrame(() => contactDialogClose?.focus({ preventScroll: true }));
};
const closeContactDialog = () => {
  if (!contactDialog) return;
  if (typeof contactDialog.close === 'function' && contactDialog.open) contactDialog.close();
  else contactDialog.removeAttribute('open');
  navContact?.setAttribute('aria-expanded', 'false');
  contactDialogReturnTarget?.focus?.({ preventScroll: true });
  contactDialogReturnTarget = null;
};
contactDialogClose?.addEventListener('click', closeContactDialog);
contactDialog?.addEventListener('click', (event) => {
  if (event.target === contactDialog) closeContactDialog();
});
contactDialog?.addEventListener('close', () => {
  navContact?.setAttribute('aria-expanded', 'false');
  contactDialogReturnTarget?.focus?.({ preventScroll: true });
  contactDialogReturnTarget = null;
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (contactDialog?.open) {
    event.preventDefault();
    closeContactDialog();
    return;
  }
  if (!contactFlipped) return;
  event.preventDefault();
  setContactFlipped(false);
});

const fallbackCopy = (text) => {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch { copied = false; }
  textarea.remove();
  return copied;
};

const COPY_PRESETS = Object.freeze({
  profile: [
    '马弘雅卉｜5年+ UI/UX 设计师',
    '',
    '专业方向：B 端产品设计 / SaaS / ERP',
    '核心优势：独立产品方案设计、多端交互设计、设计系统搭建、AI Skill 与工作流落地',
    '意向城市：西安 / 成都',
    '',
    '个人作品集：https://mahongyahui.top',
    '支持在线查看项目案例、下载简历。'
  ].join('\n')
});

const copyContactValue = async (button, labelNode) => {
  const presetKey = button?.dataset.copyPreset || '';
  const value = (presetKey && COPY_PRESETS[presetKey]) || button?.dataset.copyValue || '';
  if (!value) return;
  let copied = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      copied = true;
    } else {
      copied = fallbackCopy(value);
    }
  } catch {
    copied = fallbackCopy(value);
  }
  if (labelNode) {
    labelNode.textContent = copied ? '已复制' : '复制失败';
    window.setTimeout(() => { labelNode.textContent = button.dataset.copyLabel || '复制联系方式'; }, 1800);
  }
  showToast(copied ? (button.dataset.copyToast || '联系方式已复制') : '复制失败，请手动选择。');
};

contactCopies.forEach((button) => {
  button.addEventListener('click', () => copyContactValue(button, $('.contact-copy-label', button)));
});

contactQrTrigger?.addEventListener('click', () => {
  if (!contactQrDialog) return;
  if (typeof contactQrDialog.showModal === 'function') contactQrDialog.showModal();
  else contactQrDialog.setAttribute('open', '');
  window.requestAnimationFrame(() => contactQrDialogClose?.focus({ preventScroll: true }));
});
contactQrDialogClose?.addEventListener('click', () => contactQrDialog?.close());
contactQrDialog?.addEventListener('click', (event) => {
  if (event.target === contactQrDialog) contactQrDialog.close();
});

analyzeBtn?.addEventListener('click', analyzeJD);

const SAMPLE_JDS = Object.freeze({
  'saas-product': [
    '岗位职责：',
    '1. 负责 B 端 SaaS 管理系统与移动端产品的 UI/UX 设计与业务流程梳理；',
    '2. 参与需求分析、需求评审与开发验收，协同产品与研发推动上线交付；',
    '3. 维护组件库与设计规范，持续优化工作台与业务异常场景体验。',
    '任职要求：',
    '1. 3年以上 UI/UX 设计经验，有 ERP、CRM 或连锁门店类项目经验；',
    '2. 使用 Figma 完成高保真界面与原型设计；',
    '3. 工作地点：西安或成都，全职，具备 AI 辅助原型或客户访谈经验优先。'
  ].join('\n'),
  'erp-ui': [
    '岗位职责：',
    '1. 独立主导企业版 ERP PC 后台视觉升级与数据看板界面设计；',
    '2. 搭建并维护跨端组件库与设计规范，配合研发完成开发验收；',
    '3. 参与小程序与 App 核心业务模块的迭代交付。',
    '任职要求：',
    '1. 5年以上 UI 设计经验，熟悉企业服务与 B 端后台系统；',
    '2. 熟练使用 Figma 搭建设计系统，了解 AI Skill 协作流程优先；',
    '3. 工作地点：西安 / 成都，全职。'
  ].join('\n'),
  'game-3d': [
    '岗位职责：',
    '1. 负责游戏角色建模、场景贴图与 3D 渲染表现；',
    '2. 使用 Blender 与 Three.js 完成三维交互动效落地。',
    '任职要求：',
    '1. 本科及以上学历，5年以上游戏原画或 3D 建模经验；',
    '2. 具备独立团队管理与带人经验，工作地点：上海。'
  ].join('\n')
});

const sampleJdButtons = $$('[data-sample-jd]');
const clearActiveSampleChips = () => {
  sampleJdButtons.forEach((chip) => {
    chip.classList.remove('is-active');
    chip.setAttribute('aria-pressed', 'false');
  });
};
sampleJdButtons.forEach((chip) => {
  chip.addEventListener('click', () => {
    const sample = SAMPLE_JDS[chip.dataset.sampleJd];
    if (!sample) return;
    jdInput.value = sample;
    clearActiveSampleChips();
    chip.classList.add('is-active');
    chip.setAttribute('aria-pressed', 'true');
    analyzeJD();
  });
});
jdInput?.addEventListener('input', clearActiveSampleChips);

const dialog = $('#projectDialog');
const closeDialog = $('#closeDialog');

async function openProjectCase(projectId) {
  const library = await loadCaseLibrary();
  const project = library[projectId];
  if (!project) return;
  $('#dialogKicker').textContent = 'PROJECT EVIDENCE';
  $('#dialogIndex').textContent = project.index;
  $('#dialogTitle').textContent = project.title;
  $('#dialogSummary').textContent = project.summary;
  $('#dialogRole').textContent = project.role;
  $('#dialogFocus').textContent = project.focus;
  $('#dialogOutput').textContent = project.output;
  dialog.showModal();
  $('.case-dialog-scroll').scrollTop = 0;
}

evidenceList?.addEventListener('click', (event) => {
  const trigger = event.target.closest('.evidence-portfolio-trigger');
  if (!trigger) return;
  event.preventDefault();
  event.stopPropagation();
  openProjectCase(trigger.dataset.project);
});

resumeTrace?.addEventListener('click', (event) => {
  const traceItem = event.target.closest('.trace-split-item');
  if (traceItem) {
    const index = Number(traceItem.dataset.traceIndex);
    const requirement = activeTraceRequirements[index];
    if (!requirement) return;
    $$('.trace-split-item', resumeTrace).forEach((item) => {
      const active = item === traceItem;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const detail = $('#traceSplitDetail', resumeTrace);
    if (detail) {
      detail.innerHTML = renderTraceDetailMarkup(requirement);
      detail.scrollTop = 0;
    }
    return;
  }
  const trigger = event.target.closest('.evidence-portfolio-trigger');
  if (!trigger) return;
  event.preventDefault();
  event.stopPropagation();
  openProjectCase(trigger.dataset.project);
});

$$('.case-trigger').forEach((button) => {
  button.addEventListener('click', (event) => {
    event.stopPropagation();
    openProjectCase(button.dataset.project || button.closest('[data-project]')?.dataset.project);
  });
});

const workFilters = $$('.work-filter');
const caseCards = $$('.case-card');
const caseEmpty = $('#caseEmpty');
function applyWorkFilter(filter) {
  let visibleCount = 0;
  caseCards.forEach((card) => {
    const visible = filter === 'all' || card.dataset.category === filter;
    card.classList.toggle('is-filtered-out', !visible);
    if (visible) visibleCount += 1;
  });
  workFilters.forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-selected', String(active));
  });
  caseEmpty.classList.toggle('is-hidden', visibleCount > 0);
}
workFilters.forEach((button) => button.addEventListener('click', () => applyWorkFilter(button.dataset.filter)));

closeDialog.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

const navToggle = $('.nav-toggle');
const nav = $('.nav');
const toggleNav = () => {
  const isOpen = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
};
let suppressNextNavClick = false;
navToggle.addEventListener('pointerup', () => {
  suppressNextNavClick = true;
  toggleNav();
  window.setTimeout(() => { suppressNextNavClick = false; }, 0);
}, { passive: true });
navToggle.addEventListener('click', () => {
  if (suppressNextNavClick) return;
  toggleNav();
});
const navLinks = $$('.nav a[href^="#"]');
const navContact = $('.nav-contact');
const navItems = [...navLinks, ...(navContact ? [navContact] : [])];
const navSections = navItems
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);
const setActiveNav = (id) => {
  navItems.forEach((link) => {
    const active = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
};
const contactTitle = $('#contact-title');
const closeMobileNav = () => {
  nav.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
};
const scrollToContact = ({ behavior = 'smooth', updateHistory = true } = {}) => {
  if (!contactTitle) return;
  if (updateHistory && window.location.hash !== '#contact') {
    window.history.pushState({ section: 'contact' }, '', '#contact');
  }
  setActiveNav('contact');
  closeMobileNav();
  window.requestAnimationFrame(() => {
    const rect = contactTitle.getBoundingClientRect();
    const targetTop = Math.max(0, window.scrollY + rect.top - (window.innerHeight - rect.height) / 2);
    window.scrollTo({ top: targetTop, behavior });
  });
};
const scrollToTop = (event) => {
  event.preventDefault();
  setActiveNav('home');
  closeMobileNav();
  if (window.location.hash !== '#home') {
    window.history.replaceState({ section: 'home' }, '', '#home');
  }
  window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
};
navLinks.forEach((link) => link.addEventListener('click', () => {
  setActiveNav(link.getAttribute('href').slice(1));
  closeMobileNav();
}));
$$('a[href="#contact"]').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  closeMobileNav();
  if (contactDialog) {
    openContactDialog(link);
  } else {
    scrollToContact();
  }
}));
$$('.contact-footer a, a[href="#top"]').forEach((link) => link.addEventListener('click', scrollToTop));
const getInitialNavId = () => {
  const hashId = window.location.hash.slice(1);
  if (hashId && navItems.some((link) => link.getAttribute('href') === `#${hashId}`)) return hashId;

  const focusLine = window.innerHeight * .45;
  const visibleSections = navSections
    .map((section) => ({ section, rect: section.getBoundingClientRect() }))
    .filter(({ rect }) => rect.top <= focusLine && rect.bottom >= focusLine)
    .sort((a, b) => Math.abs(a.rect.top - focusLine) - Math.abs(b.rect.top - focusLine));
  return visibleSections[0]?.section.id || 'home';
};
setActiveNav(getInitialNavId());
let activeNavFrame = 0;
const updateActiveNavFromScroll = () => {
  activeNavFrame = 0;
  if (!navSections.length) return;

  const hashId = window.location.hash.slice(1);
  const hashSection = navSections.find((section) => section.id === hashId);
  if (hashSection) {
    const hashRect = hashSection.getBoundingClientRect();
    if (hashRect.bottom > 0 && hashRect.top < window.innerHeight) {
      setActiveNav(hashSection.id);
      return;
    }
  }

  const atDocumentEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atDocumentEnd) {
    setActiveNav(navSections[navSections.length - 1].id);
    return;
  }

  const focusLine = window.scrollY + window.innerHeight * .45;
  const candidates = navSections
    .map((section) => ({ section, rect: section.getBoundingClientRect() }))
    .filter(({ rect }) => rect.top + window.scrollY <= focusLine && rect.bottom + window.scrollY >= focusLine)
    .sort((a, b) => Math.abs((a.rect.top + window.scrollY) - focusLine) - Math.abs((b.rect.top + window.scrollY) - focusLine));
  const current = candidates[0]?.section;
  if (current) setActiveNav(current.id);
};
const scheduleActiveNavUpdate = () => {
  if (activeNavFrame) return;
  activeNavFrame = window.requestAnimationFrame(updateActiveNavFromScroll);
};
window.addEventListener('hashchange', () => {
  setActiveNav(getInitialNavId());
  scheduleActiveNavUpdate();
}, { passive: true });
window.addEventListener('popstate', () => {
  setActiveNav(getInitialNavId());
  if (window.location.hash === '#contact') scrollToContact({ behavior: 'auto', updateHistory: false });
  scheduleActiveNavUpdate();
}, { passive: true });
window.addEventListener('scroll', scheduleActiveNavUpdate, { passive: true });
window.addEventListener('resize', scheduleActiveNavUpdate, { passive: true });
scheduleActiveNavUpdate();

initHeroLens();
initExperience();
initReveal();

let featuredWorkMounted = false;
const mountFeaturedWork = () => {
  if (featuredWorkMounted) return;
  featuredWorkMounted = true;
  import('./modules/featured-work.js?v=20261230-v71.1').then(({ initFeaturedWork }) => initFeaturedWork());
};
const workSection = $('#work');
const hasQueryOnlyCase = !window.location.hash && Boolean(new URLSearchParams(window.location.search).get('case')?.trim());
if (/#(?:work|case[=\/])/.test(window.location.hash) || hasQueryOnlyCase) {
  mountFeaturedWork();
} else if (workSection && typeof window.IntersectionObserver === 'function') {
  const workObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    workObserver.disconnect();
    mountFeaturedWork();
  }, { rootMargin: '1100px 0px' });
  workObserver.observe(workSection);
  window.addEventListener('load', () => {
    window.setTimeout(() => {
      workObserver.disconnect();
      mountFeaturedWork();
    }, 2200);
  }, { once: true });
} else {
  mountFeaturedWork();
}
if (window.location.hash === '#contact') {
  scrollToContact({ behavior: 'auto', updateHistory: false });
  window.addEventListener('load', () => {
    window.setTimeout(() => {
      if (window.location.hash === '#contact') scrollToContact({ behavior: 'auto', updateHistory: false });
    }, 160);
  }, { once: true });
}
