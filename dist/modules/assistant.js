const $ = id => document.getElementById(id);
const chat = $('aiChat'), input = $('aiInput'), status = $('aiStatus'), scroll = $('aiScroll');
const generate = $('aiGenerate'), output = $('aiAnalysis'), reportStatus = $('aiReportStatus');
const create = (tag,text,cls) => {
  const node=document.createElement(tag);
  node.textContent=text;
  if(cls) node.className=cls;
  return node;
};
function sources(container,items) {
  if (!items?.length) return;
  const links=create('div','','ai-sources');
  for(const {title,href} of items) {
    if(!/^\/projects\/[a-z0-9-]+\/$/.test(href)) continue;
    const link=create('a',title+' ↗');
    link.href=href;
    link.target='_blank';
    link.rel='noopener noreferrer';
    links.append(link);
  }
  container.append(links);
}
async function request(payload,signal) {
  const assistantEndpoints = ['127.0.0.1','localhost'].includes(location.hostname)
    ? ['/api/assistant']
    : [
      'https://api.mahongyahui.top/api/assistant',
      'https://portfolio-ai.mahongyahui.workers.dev/api/assistant'
    ];
  let lastError;
  for (const assistantEndpoint of assistantEndpoints) {
    const timeoutController = new AbortController();
    const timeoutId = setTimeout(() => timeoutController.abort(), 45000);
    const forwardAbort = () => timeoutController.abort();
    if (signal?.aborted) timeoutController.abort();
    else signal?.addEventListener('abort', forwardAbort, { once: true });
    try {
      const res=await fetch(assistantEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:timeoutController.signal});
      const result=await res.json();
      if(!res.ok) throw Object.assign(new Error(result.error),{code:res.status});
      return result;
    } catch (error) {
      if (signal?.aborted) throw error;
      lastError = timeoutController.signal.aborted
        ? Object.assign(new Error('AI 响应较慢，请稍后重试。'), { code: 408 })
        : error;
      const canTryFallback = !lastError.code || lastError.code === 408;
      if (!canTryFallback || assistantEndpoint === assistantEndpoints[assistantEndpoints.length - 1]) throw lastError;
    } finally {
      clearTimeout(timeoutId);
      signal?.removeEventListener('abort', forwardAbort);
    }
  }
  throw lastError;
}
function errorMessage(target,err) {
  target.textContent=err.code&&err.message?err.message:'当前网络暂时连接不上 AI，可先浏览作品案例或点击「联系我」直接沟通。';
  if([503,401,402].includes(err.code)&&location.hostname==='127.0.0.1') {
    const link=create('a','连接 DeepSeek ↗');
    link.href='/setup';
    link.target='_blank';
    link.rel='noopener';
    target.append(' ',link);
  }
}

const FALLBACK_UNKNOWN = '这个公开资料里没有写，你可以直接联系雅卉问。';

const CONFIRMED_CHAT = [
  {
    match: /^(?:请)?(?:用\s*)?30\s*秒.*(?:核心)?优势|(?:她的?|雅卉的?)?核心优势(?:是什么|有哪些)?[？?]?$|30\s*秒介绍/i,
    answer: '马弘雅卉有 5 年+ UI/UX 设计经验，三段正式职位均为 UI 设计师，兼做部分产品设计。核心优势是 B 端与多端产品设计：做过 2000+ 存量企业客户的 PC 端 ERP 视觉升级，1 周内搭出 UI 基线供研发复用；沉淀约 25 类组件的设计系统与 AI 辅助设计协作实践；也参与连锁门店 App、餐饮 SaaS 后台与点餐端、小程序等从 0 到 1 或视觉升级项目。',
    sources: [{ title: '企业级 ERP 视觉升级', href: '/projects/wanji-erp/' }, { title: '设计系统与 AI Skill', href: '/projects/wanji-ui-skill/' }]
  },
  {
    match: /(?:设计规范|规范|组件库|设计系统).*(?:ai\s*skill|ui\s*skill|skill)|(?:ai\s*skill|ui\s*skill|skill).*(?:设计规范|规范|怎么做|怎么做出来|如何|搭建|封装|落地|使用率|组件)|怎么把.*(?:做成|封装成|变成).*skill|组件使用率/i,
    answer: '雅卉先自主建立 Figma 设计基线与组件库，将基础、组件、布局及交互规范整理成结构化规则，再借助 AI 封装为 Skill。\n\n她使用真实业务页面验证生成效果，将发现的问题反向沉淀到 Skill，同时补齐组件库，形成双向迭代机制。最终打包交付研发并组织培训，目前已应用于多个内部平台，组件使用率达到 85%。',
    sources: [{ title: '设计系统与 AI Skill', href: '/projects/wanji-ui-skill/' }]
  }
];

const RESTRICTED_CHAT_RE = /薪资|月薪|年薪|年包|期望薪资|待遇|现公司内部|公司内部信息|未公开项目|未公开.*细节/i;

const FALLBACK_CHAT = [
  {
    match: /30\s*秒|核心优势|优势|介绍一下|是谁|擅长/i,
    answer: CONFIRMED_CHAT[0].answer,
    sources: CONFIRMED_CHAT[0].sources
  },
  {
    match: /skill|规范|组件库|设计系统|ai/i,
    answer: CONFIRMED_CHAT[1].answer,
    sources: CONFIRMED_CHAT[1].sources
  },
  {
    match: /万机小程序|1\s*周|小程序/i,
    answer: '她在约 1 周内独立完成万机小程序经营首页、上下游分流与小程序设计体系重构，在不打乱原有高频经营路径的前提下拓展业务入口，并沉淀了会员体系视觉与核心组件规范。',
    sources: [{ title: '万机小程序视觉升级', href: '/projects/wanji-miniprogram/' }]
  },
  {
    match: /0\s*到\s*1|从\s*0|餐饮|saas|门店|app/i,
    answer: '她主导过多个从 0 到 1 的 B 端与多端项目：如餐饮 SaaS 管理系统（前期无专职 PM，独立完成产品方案、交互与 UI，覆盖工作台、数据中心、进销存与商品管理）以及连锁门店管理 App 的核心业务模块设计。',
    sources: [{ title: '餐饮 SaaS 管理系统', href: '/projects/chaozhanggui-saas/' }, { title: '连锁门店管理 App', href: '/projects/wanji-app/' }]
  },
  {
    match: /法庭|争议|客服|工作台/i,
    answer: '在交易与服务协作场景中，她负责了小小法庭（用一套动态详情骨架统一三方视角，结合盲投防误触与 3D 手机法官 IP 建立同行裁决信任感）与客服工作台三栏重构（串联 SLA 预警、客户画像与接待日报）。',
    sources: [{ title: '小小法庭体验设计', href: '/projects/xiao-fa-ting/' }, { title: '客服工作台体验优化', href: '/projects/service-desk/' }]
  },
  {
    match: /联系|微信|邮箱|电话|城市|地点/i,
    answer: '她目前的意向城市为西安 / 成都（也支持远程），你可以直接点击页面右侧「联系我」查看邮箱、电话和微信二维码，或一键复制个人简介与作品集链接。',
    sources: []
  },
  {
    match: RESTRICTED_CHAT_RE,
    answer: FALLBACK_UNKNOWN,
    sources: []
  }
];

function matchFallbackChat(question) {
  const hit = FALLBACK_CHAT.find((item) => item.match.test(question));
  return hit ? { answer: hit.answer, sources: hit.sources } : null;
}

function normalizeChatResponse(question, data) {
  if (current === job) return data;
  const confirmed = CONFIRMED_CHAT.find((item) => item.match.test(question));
  if (confirmed) return { answer: confirmed.answer, sources: confirmed.sources };
  if (RESTRICTED_CHAT_RE.test(question)) return { answer: FALLBACK_UNKNOWN, sources: [] };
  const answer = typeof data?.answer === 'string' ? data.answer.trim() : '';
  if (!answer) return data;
  if (/公开资料未说明/.test(answer)) {
    const noSources = !Array.isArray(data?.sources) || data.sources.length === 0;
    if (noSources || /^(?:关于[^，。！？]*[，,])?公开资料未说明/.test(answer)) {
      return { answer: FALLBACK_UNKNOWN, sources: [] };
    }
    return {
      ...data,
      answer: answer.replace(/公开资料未说明/g, '公开资料里没有写，你可以直接联系雅卉问')
    };
  }
  return data;
}
const newThread=()=>({turns:[],draft:''});
const general=newThread();
let job=newThread(), current=general, jd='', report=null, reportRequest, chatRequest;
let viewingPrompts=false, inlinePromptsOpen=false;
const QUICK_PROMPTS=[...($('aiPrompts')?.querySelectorAll('button')||[])].map(b=>b.textContent.trim()).filter(Boolean);
const promptListBtn=$('aiPromptListBtn');
const launchBtn=$('aiLaunch');
const chatAvatar=$('aiChatAvatar');
let avatarTimer=0;
function setAvatarState(nextState, revertAfterMs=0) {
  clearTimeout(avatarTimer);
  avatarTimer=0;
  if (launchBtn) launchBtn.dataset.state=nextState;
  if (chatAvatar) chatAvatar.dataset.state=nextState;
  if (revertAfterMs>0) {
    avatarTimer=setTimeout(()=>{
      const base=chat.open?'listening':'idle';
      if (launchBtn) launchBtn.dataset.state=base;
      if (chatAvatar) chatAvatar.dataset.state=base;
    }, revertAfterMs);
  }
}
if (launchBtn) {
  launchBtn.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'touch' && !chat.open && launchBtn.dataset.state === 'idle') {
      setAvatarState('hover');
    }
  });
  launchBtn.addEventListener('pointerleave', () => {
    if (!chat.open && launchBtn.dataset.state === 'hover') {
      setAvatarState('idle');
    }
  });
}
function updateInput(){
  input.style.height='auto';
  input.style.height=input.scrollHeight+'px';
}
function bottom(){scroll.scrollTop=scroll.scrollHeight}
function draw(){
  const log=$('aiThread');
  log.replaceChildren();
  const follow=current===job;
  const hasTurns=current.turns.length>0;
  const showIntro=!follow&&(!hasTurns||viewingPrompts);
  $('aiTitle').textContent=follow?'岗位追问':'雅卉的 AI 分身';
  const sub=$('aiSubtitle');
  if(sub) sub.textContent=follow?'已带入当前岗位 JD 上下文，支持继续追问':'基于公开作品集与真实经历回答';
  $('aiIntro').hidden=!showIntro;
  log.hidden=showIntro;
  $('aiSwap').hidden=!follow;
  if(promptListBtn) {
    promptListBtn.hidden=follow||!hasTurns;
    promptListBtn.textContent=viewingPrompts?'返回对话':'快捷问题';
  }
  $('aiPrivacy').textContent=follow?'追问时会把岗位描述和近期对话发给 DeepSeek。回答仅供参考。':'问题与近期对话将发送给 DeepSeek，请勿填写隐私信息。回答仅供参考。';
  if(follow&&report) {
    log.append(create('p','这份岗位的匹配依据','ai-message'),create('p',report.strength+'\n\n待核实：'+report.gap+'\n\n建议追问：'+report.question,'ai-message'));
    sources(log,report.sources);
  }
  const askedSet=new Set(current.turns.map(t=>t.question));
  for(const turn of current.turns) {
    log.append(create('p',turn.question,'ai-message ai-mine'));
    if(turn.answer) {
      log.append(create('p',turn.answer,'ai-message'));
      sources(log,turn.sources);
    }
  }
  const lastTurn=current.turns[current.turns.length-1];
  if(!follow&&!showIntro&&lastTurn?.answer&&!chatRequest&&QUICK_PROMPTS.length) {
    const actions=create('div','','ai-thread-actions');
    const toggleBtn=create('button',inlinePromptsOpen?'收起快捷问题 ▴':'换个问题 ▾','ai-action-chip');
    toggleBtn.type='button';
    toggleBtn.setAttribute('aria-expanded',String(inlinePromptsOpen));
    const backBtn=create('button','返回问题列表','ai-action-chip');
    backBtn.type='button';
    const panel=create('div','','ai-quick-panel');
    panel.hidden=!inlinePromptsOpen;
    const head=create('div','QUICK PROMPTS · 换个问题','ai-quick-panel-head');
    panel.append(head);
    for(const q of QUICK_PROMPTS) {
      const btn=create('button',q,askedSet.has(q)?'is-asked':'');
      btn.type='button';
      btn.onclick=()=>{
        inlinePromptsOpen=false;
        viewingPrompts=false;
        ask(q);
      };
      panel.append(btn);
    }
    toggleBtn.onclick=()=>{
      inlinePromptsOpen=!inlinePromptsOpen;
      panel.hidden=!inlinePromptsOpen;
      toggleBtn.textContent=inlinePromptsOpen?'收起快捷问题 ▴':'换个问题 ▾';
      toggleBtn.setAttribute('aria-expanded',String(inlinePromptsOpen));
      if(inlinePromptsOpen) bottom();
    };
    backBtn.onclick=()=>{
      inlinePromptsOpen=false;
      viewingPrompts=true;
      status.replaceChildren();
      draw();
      scroll.scrollTop=0;
      setAvatarState('listening');
    };
    actions.append(toggleBtn,backBtn);
    log.append(actions,panel);
  }
  if(showIntro) scroll.scrollTop=0;
  else bottom();
}
function cancelChat(){
  if(chatRequest){
    chatRequest.abort();
    const pending=current.turns.pop();
    current.draft=pending.question;
    chatRequest=null;
  } else current.draft=input.value;
  status.replaceChildren();
  input.readOnly=false;
  $('aiSend').disabled=false;
}
function show(thread) {
  if(chat.open) cancelChat();
  current=thread;
  if(!chat.open) chat.showModal();
  input.value=current.draft;
  updateInput();
  draw();
  setAvatarState('listening');
  if(!current.turns.length) scroll.scrollTop=0;
  $('aiClose').focus({preventScroll:true});
}
$('aiLaunch').onclick=()=>show(general);
$('aiSwap').onclick=()=>show(general);
if(promptListBtn) {
  promptListBtn.onclick=()=>{
    if(chatRequest) cancelChat();
    inlinePromptsOpen=false;
    viewingPrompts=!viewingPrompts;
    status.replaceChildren();
    draw();
    setAvatarState('listening');
  };
}
$('aiClose').onclick=()=>chat.close();
chat.addEventListener('close',()=>{
  cancelChat();
  setAvatarState('idle');
});
chat.addEventListener('click',e=>{
  if(e.target!==chat) return;
  const r=chat.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) chat.close();
});
chat.querySelectorAll('.ai-links a').forEach(a=>a.addEventListener('click',()=>chat.close()));
async function ask(question){
  if(!question||chatRequest) return;
  viewingPrompts=false;
  inlinePromptsOpen=false;
  const controller=chatRequest=new AbortController();
  const history=current.turns.slice(-4).map(({question,answer})=>({question,answer}));
  const turn={question};
  current.turns.push(turn);
  input.value='';
  input.readOnly=true;
  $('aiSend').disabled=true;
  updateInput();
  status.textContent='正在查阅公开资料…';
  setAvatarState('thinking');
  draw();
  try{
    const data=await request({mode:'chat',message:question,history,...(current===job?{jd,report}:{jd:''})},controller.signal);
    if(controller.signal.aborted) return;
    Object.assign(turn,normalizeChatResponse(question,data));
    status.textContent='';
    current.draft='';
    chatRequest=null;
    input.readOnly=false;
    $('aiSend').disabled=false;
    draw();
    setAvatarState('answering', 2800);
  }catch(err){
    if(controller.signal.aborted) return;
    const presetFallback = current !== job ? matchFallbackChat(question) : null;
    if (presetFallback) {
      Object.assign(turn, presetFallback);
      status.textContent='';
      current.draft='';
      chatRequest=null;
      input.readOnly=false;
      $('aiSend').disabled=false;
      draw();
      setAvatarState('answering', 2800);
      return;
    }
    current.turns.pop();
    current.draft=input.value=question;
    updateInput();
    draw();
    setAvatarState('error');
    errorMessage(status,err);
    const retry=create('button','重试','ai-retry');
    retry.type='button';
    retry.onclick=()=>$('aiForm').requestSubmit();
    status.append(retry);
    bottom();
  }finally{
    if(chatRequest===controller){
      chatRequest=null;
      input.readOnly=false;
      $('aiSend').disabled=false;
    }
  }
}
$('aiForm').onsubmit=e=>{
  e.preventDefault();
  if(!input.value.trim()){input.value='';input.reportValidity();return}
  ask(input.value.trim());
};
input.oninput=()=>{
  updateInput();
  if(!chatRequest) {
    status.replaceChildren();
    if(chat.open) setAvatarState('listening');
  }
};
function fitKeyboard(){
  const vp=window.visualViewport;
  if(!vp||vp.scale!==1) return;
  const inset=Math.max(0,innerHeight-vp.height-vp.offsetTop);
  chat.style.setProperty('--keyboard',inset+'px');
  chat.style.setProperty('--visible-height',vp.height+'px');
}
window.visualViewport?.addEventListener('resize',fitKeyboard);
window.visualViewport?.addEventListener('scroll',fitKeyboard);
fitKeyboard();
input.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey&&e.keyCode!==229){
    e.preventDefault();
    $('aiForm').requestSubmit();
  }
};
$('aiPrompts').querySelectorAll('button').forEach(b=>b.onclick=()=>ask(b.textContent));
const cleanMd = s => String(s||'').replace(/\*\*(.*?)\*\*/g,'$1').replace(/__(.*?)__/g,'$1').replace(/`([^`]+)`/g,'$1').trim();
const DIM_META = [
  { key:'professional', label:'专业技能匹配', shortLabel:'专业技能' },
  { key:'project', label:'项目经验匹配', shortLabel:'项目经验' },
  { key:'responsibility', label:'岗位职责匹配', shortLabel:'岗位职责' },
  { key:'industry', label:'行业背景匹配', shortLabel:'行业背景' },
  { key:'constraint', label:'任职条件匹配', shortLabel:'任职条件' }
];
const STATUS_BADGE = { supported:'符合', pending:'待核实', unmet:'不满足' };
let localSnap = null;

function levelTone(level, score, blocked) {
  if (blocked || level === '硬性条件受限' || level === '匹配度偏低' || (typeof score === 'number' && score < 55)) return 'reject';
  if (level === '谨慎评估' || (typeof score === 'number' && score < 75)) return 'warn';
  return 'high';
}

function renderVerdictRows(items) {
  output.replaceChildren();
  for (const [label, text] of items) {
    if (!text) continue;
    const row = create('div', '', 'ai-verdict-row');
    row.append(create('h4', label), create('p', text));
    output.append(row);
  }
}

function renderEvidenceList(items) {
  const list = $('unifiedEvidenceList');
  if (!list) return;
  list.replaceChildren();
  if (!items?.length) {
    list.append(create('p', '当前岗位描述较简短，可展开下方逐条对照查看明细。', 'match-evidence-empty'));
    return;
  }
  for (const item of items) {
    const row = create('div', '', `match-evidence-item is-${item.status || 'pending'}`);
    const badge = create('span', STATUS_BADGE[item.status] || '对照', `evidence-pill is-${item.status || 'pending'}`);
    const req = create('strong', cleanMd(item.requirement), 'evidence-req');
    const proof = create('p', cleanMd(item.proof), 'evidence-proof');
    row.append(badge, req, proof);
    list.append(row);
  }
  const meta = $('evidenceMeta');
  if (meta) meta.textContent = `共 ${items.length} 条关键对照`;
}

function buildLocalEvidence(localResult) {
  if (!localResult) return [];
  const items = [];
  const seen = new Set();
  const push = (status, requirement, proof) => {
    const req = cleanMd(requirement);
    if (!req || seen.has(req) || items.length >= 5) return;
    seen.add(req);
    items.push({ status, requirement: req, proof: cleanMd(proof) || '详见下方原文逐条对照。' });
  };
  const reqs = localResult.requirements || [];
  for (const r of reqs.filter(x => x.status === 'unmet')) {
    push('unmet', r.normalized_requirement || r.raw_text, r.explanation || '公开资料中未满足该项要求。');
  }
  for (const r of reqs.filter(x => x.status === 'pending')) {
    push('pending', r.normalized_requirement || r.raw_text, r.explanation || '公开资料未明确说明，建议面试核实。');
  }
  for (const r of reqs.filter(x => x.status === 'supported')) {
    const firstProof = r.matched_evidence?.[0]?.title ? `关联经历：${r.matched_evidence[0].title}。${r.explanation || ''}` : (r.explanation || '公开作品集与经历中有对应实践支持。');
    push('supported', r.normalized_requirement || r.raw_text, firstProof);
  }
  return items;
}

const LOCAL_CASE_LINKS = [
  { match: /ERP|企业版/i, title: '企业级 ERP 视觉升级', href: '/projects/wanji-erp/' },
  { match: /Skill|规范|组件库/i, title: '设计系统与 AI Skill', href: '/projects/wanji-ui-skill/' },
  { match: /餐饮|SaaS|门店进销存/i, title: '餐饮 SaaS 管理系统', href: '/projects/chaozhanggui-saas/' },
  { match: /连锁|门店.*App|万机掌柜/i, title: '连锁门店管理 App', href: '/projects/wanji-app/' },
  { match: /小程序/i, title: '万机小程序视觉升级', href: '/projects/wanji-miniprogram/' },
  { match: /客服|CRM|IM/i, title: '客服工作台体验优化', href: '/projects/service-desk/' },
  { match: /法庭/i, title: '小小法庭体验设计', href: '/projects/xiao-fa-ting/' }
];

function buildLocalSources(localResult) {
  const map = new Map();
  for (const rec of (localResult?.evidenceRecords || [])) {
    const name = `${rec.project_name || ''} ${rec.work_content || ''}`;
    for (const item of LOCAL_CASE_LINKS) {
      if (item.match.test(name) && !map.has(item.href)) {
        map.set(item.href, { title: item.title, href: item.href });
        break;
      }
    }
    if (map.size >= 2) break;
  }
  return [...map.values()];
}

function renderScorePanel(score, levelLabel, dims, blocked) {
  const tone = levelTone(levelLabel, score, blocked);
  const ring = $('scoreRing');
  const statusEl = $('scoreStatus');
  if (ring) {
    ring.className = `score-ring score-${tone}${blocked ? ' is-blocked' : ''}`;
    ring.style.setProperty('--score-angle', `${(score ?? 0) * 3.6}deg`);
  }
  if (localSnap?.renderScoreNumber) localSnap.renderScoreNumber(score);
  else if ($('scoreValue')) $('scoreValue').textContent = score ?? '--';
  if (statusEl) {
    statusEl.textContent = levelLabel || '已评估';
    statusEl.className = `score-status is-${tone}${blocked ? ' is-blocked' : ''}`;
  }
  if (localSnap?.renderRadarSvg && dims) localSnap.renderRadarSvg(dims);
}

function renderLoadingState() {
  const mr = $('matchResult');
  mr?.classList.add('is-analyzing');
  mr?.classList.remove('has-ai-report', 'is-fallback');
  const badge = $('reportModeBadge');
  if (badge) badge.textContent = '分析中…';
  if ($('scoreValue')) $('scoreValue').textContent = '--';
  if ($('scoreStatus')) {
    $('scoreStatus').textContent = '分析中';
    $('scoreStatus').className = 'score-status';
  }
  if ($('scoreTitle')) $('scoreTitle').textContent = '正在对照岗位要求与公开经历…';
  if (localSnap?.renderRadarSvg) {
    localSnap.renderRadarSvg(DIM_META.map(d => ({ ...d, score: null })));
  }
  output.replaceChildren();
  for (let i = 0; i < 3; i++) {
    const sk = create('div', '', 'ai-skeleton-row');
    sk.append(create('span', '', 'ai-skeleton-label'), create('span', '', 'ai-skeleton-line'));
    output.append(sk);
  }
  const evList = $('unifiedEvidenceList');
  if (evList) {
    evList.replaceChildren();
    for (let i = 0; i < 3; i++) {
      evList.append(create('div', '', 'match-evidence-skeleton'));
    }
  }
  if ($('evidenceMeta')) $('evidenceMeta').textContent = '正在对照公开作品集与真实经历…';
  if ($('aiReportFooter')) $('aiReportFooter').hidden = true;
  if ($('aiFollow')) $('aiFollow').hidden = true;
  reportStatus.textContent = '';
  generate.disabled = true;
  generate.textContent = '分析中…';
}

function renderLocalFallback(reasonText) {
  if (!localSnap?.localResult) return;
  const { localResult, localCopy, localLevel } = localSnap;
  const mr = $('matchResult');
  mr?.classList.remove('is-analyzing', 'has-ai-report');
  mr?.classList.add('is-fallback');
  const badge = $('reportModeBadge');
  if (badge) badge.textContent = '已完成分析';
  const levelLabel = localResult.blocked ? '硬性条件受限' : localLevel.label;
  renderScorePanel(localResult.score, levelLabel, localResult.dimensions, localResult.blocked);
  if ($('scoreTitle')) $('scoreTitle').textContent = localCopy.title;
  const hitSummary = localResult.matchedItems.length
    ? `公开资料支持 ${localResult.matchedItems.length} 项岗位要求，涵盖：${localResult.matchedItems.slice(0, 4).map(cleanMd).join('、')}${localResult.matchedItems.length > 4 ? '等' : ''}。`
    : '当前岗位描述与公开经历的显性重合较少，建议结合下方逐条对照进一步确认。';
  const gapParts = [];
  if (localResult.blocked && localResult.gateReasons?.[0]) gapParts.push(cleanMd(localResult.gateReasons[0]));
  if (localResult.unmetItems?.length) gapParts.push(`明确不满足：${localResult.unmetItems.slice(0, 3).map(cleanMd).join('、')}`);
  if (localResult.unknownItems?.length) gapParts.push(`待补充核实：${localResult.unknownItems.slice(0, 3).map(cleanMd).join('、')}`);
  const gapSummary = gapParts.length ? gapParts.join('；') + '。' : '当前已识别的必备要求均有资料支持，建议面试核实具体业务分工颗粒度。';
  const questionSummary = localResult.interviewQuestions?.[0]
    ? cleanMd(localResult.interviewQuestions[0])
    : '可结合具体业务目标，追问她在主导复杂系统设计重构与研发协作落地中的关键取舍。';
  renderVerdictRows([
    ['匹配亮点', hitSummary],
    ['待核实项', gapSummary],
    ['面试追问', questionSummary]
  ]);
  const sourcesBox = $('aiReportSources');
  if (sourcesBox) {
    sourcesBox.replaceChildren();
    sources(sourcesBox, buildLocalSources(localResult));
  }
  if ($('aiReportFooter')) $('aiReportFooter').hidden = false;
  if ($('aiFollow')) $('aiFollow').hidden = false;
  renderEvidenceList(buildLocalEvidence(localResult));
  $('aiNotice').textContent = '基于公开作品集与真实经历生成，仅供参考。';
  reportStatus.textContent = '';
  generate.disabled = false;
  generate.textContent = '重新评估';
}

function renderAiResult(data) {
  const mr = $('matchResult');
  mr?.classList.remove('is-analyzing', 'is-fallback');
  mr?.classList.add('has-ai-report');
  const localResult = localSnap?.localResult;
  const hasAiDims = data.dimensions && Object.values(data.dimensions).some(v => typeof v === 'number');
  const dims = hasAiDims
    ? DIM_META.map(d => ({ ...d, score: typeof data.dimensions[d.key] === 'number' ? data.dimensions[d.key] : null }))
    : localResult?.dimensions;
  const score = typeof data.score === 'number' ? data.score : (localResult?.score ?? null);
  const blocked = data.level === '硬性条件受限' || Boolean(!data.level && localResult?.blocked);
  const levelLabel = data.level || (blocked ? '硬性条件受限' : (localSnap?.localLevel?.label || '已评估'));
  renderScorePanel(score, levelLabel, dims, blocked);
  if ($('scoreTitle')) $('scoreTitle').textContent = data.verdict || localSnap?.localCopy?.title || 'AI 岗位适配评估完成';
  renderVerdictRows([
    ['匹配亮点', data.strength],
    ['待核实项', data.gap],
    ['面试追问', data.question]
  ]);
  const sourcesBox = $('aiReportSources');
  if (sourcesBox) {
    sourcesBox.replaceChildren();
    sources(sourcesBox, data.sources?.length ? data.sources : buildLocalSources(localResult));
  }
  if ($('aiReportFooter')) $('aiReportFooter').hidden = false;
  if ($('aiFollow')) $('aiFollow').hidden = false;
  const evItems = Array.isArray(data.evidence) && data.evidence.length ? data.evidence : buildLocalEvidence(localResult);
  renderEvidenceList(evItems);
  const badge = $('reportModeBadge');
  if (badge) badge.textContent = '已完成分析';
  $('aiNotice').textContent = '基于公开作品集与真实经历生成，仅供参考。';
  reportStatus.textContent = '';
  generate.disabled = false;
  generate.textContent = '重新评估';
}

async function runEvaluation() {
  if (!jd || reportRequest) return;
  if (jd.length > 6000) {
    renderLocalFallback('');
    return;
  }
  const controller = reportRequest = new AbortController();
  renderLoadingState();
  try {
    const data = await request({ mode: 'report', jd }, controller.signal);
    if (controller.signal.aborted) return;
    report = data;
    job = newThread();
    renderAiResult(data);
  } catch (err) {
    if (controller.signal.aborted) return;
    renderLocalFallback('');
  } finally {
    if (reportRequest === controller) {
      reportRequest = null;
      generate.disabled = false;
    }
  }
}

function reset(next, snap = null) {
  reportRequest?.abort();
  reportRequest = null;
  if (current === job && chat.open) chat.close();
  job = newThread();
  jd = next;
  report = null;
  localSnap = snap;
  if (!jd) {
    $('matchResult')?.classList.remove('is-analyzing', 'has-ai-report', 'is-fallback');
    output.replaceChildren();
    $('unifiedEvidenceList')?.replaceChildren();
    $('aiReportSources')?.replaceChildren();
    if ($('aiReportFooter')) $('aiReportFooter').hidden = true;
    reportStatus.textContent = '';
    return;
  }
  runEvaluation();
}

$('matchResult')?.addEventListener('portfolio:matched', e => reset(e.detail.jd, e.detail));
$('jdInput')?.addEventListener('input', () => {
  if (jd && $('jdInput').value.trim() !== jd) reset('');
});
if (generate) generate.onclick = () => runEvaluation();
if ($('aiFollow')) $('aiFollow').onclick = () => show(job);
