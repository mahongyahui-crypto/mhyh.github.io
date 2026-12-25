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
  const assistantEndpoint = ['127.0.0.1','localhost'].includes(location.hostname)
    ? '/api/assistant'
    : 'https://portfolio-ai.mahongyahui.workers.dev/api/assistant';
  const res=await fetch(assistantEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.any([signal,AbortSignal.timeout(46000)])});
  const result=await res.json();
  if(!res.ok) throw Object.assign(new Error(result.error),{code:res.status});
  return result;
}
function errorMessage(target,err) {
  target.textContent=err.code&&err.message?err.message:'无法连接 AI，请检查本地服务后重试。';
  if([503,401,402].includes(err.code)&&location.hostname==='127.0.0.1') {
    const link=create('a','连接 DeepSeek ↗');
    link.href='/setup';
    link.target='_blank';
    link.rel='noopener';
    target.append(' ',link);
  }
}
const newThread=()=>({turns:[],draft:''});
const general=newThread();
let job=newThread(), current=general, jd='', report=null, reportRequest, chatRequest;
function updateInput(){
  input.style.height='auto';
  input.style.height=input.scrollHeight+'px';
}
function bottom(){scroll.scrollTop=scroll.scrollHeight}
function draw(){
  const log=$('aiThread');
  log.replaceChildren();
  const follow=current===job;
  $('aiTitle').textContent=follow?'岗位追问':'雅卉的 AI 分身';
  const sub=$('aiSubtitle');
  if(sub) sub.textContent=follow?'已带入当前岗位 JD 上下文，支持继续追问':'基于公开作品集与真实经历回答';
  $('aiIntro').hidden=follow||current.turns.length>0;
  $('aiSwap').hidden=!follow;
  $('aiPrivacy').textContent=follow?'追问时会把岗位描述和近期对话发给 DeepSeek。回答仅供参考。':'问题与近期对话将发送给 DeepSeek，请勿填写隐私信息。回答仅供参考。';
  if(follow&&report) {
    log.append(create('p','这份岗位的匹配依据','ai-message'),create('p',report.strength+'\n\n待核实：'+report.gap+'\n\n建议追问：'+report.question,'ai-message'));
    sources(log,report.sources);
  }
  for(const turn of current.turns) {
    log.append(create('p',turn.question,'ai-message ai-mine'));
    if(turn.answer) {
      log.append(create('p',turn.answer,'ai-message'));
      sources(log,turn.sources);
    }
  }
  bottom();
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
  if(!current.turns.length) scroll.scrollTop=0;
  $('aiClose').focus({preventScroll:true});
}
$('aiLaunch').onclick=()=>show(general);
$('aiSwap').onclick=()=>show(general);
$('aiClose').onclick=()=>chat.close();
chat.addEventListener('close',cancelChat);
chat.addEventListener('click',e=>{
  if(e.target!==chat) return;
  const r=chat.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) chat.close();
});
chat.querySelectorAll('.ai-links a').forEach(a=>a.addEventListener('click',()=>chat.close()));
async function ask(question){
  if(!question||chatRequest) return;
  const controller=chatRequest=new AbortController();
  const history=current.turns.slice(-4).map(({question,answer})=>({question,answer}));
  const turn={question};
  current.turns.push(turn);
  input.value='';
  input.readOnly=true;
  $('aiSend').disabled=true;
  updateInput();
  status.textContent='正在查阅公开资料…';
  draw();
  try{
    const data=await request({mode:'chat',message:question,history,...(current===job?{jd,report}:{jd:''})},controller.signal);
    if(controller.signal.aborted) return;
    Object.assign(turn,data);
    status.textContent='';
    current.draft='';
    draw();
  }catch(err){
    if(controller.signal.aborted) return;
    current.turns.pop();
    current.draft=input.value=question;
    updateInput();
    draw();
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
  if(!chatRequest)status.replaceChildren();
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
function reset(next){
  reportRequest?.abort();
  reportRequest=null;
  if(current===job&&chat.open) chat.close();
  job=newThread();
  jd=next;
  report=null;
  $('matchResult')?.classList.remove('has-ai-report');
  const badge=$('reportModeBadge');
  if(badge) badge.textContent='本地五维';
  $('aiReport').hidden=!jd;
  output.replaceChildren();
  $('aiReportSources')?.replaceChildren();
  const footer=$('aiReportFooter');
  if(footer) footer.hidden=true;
  reportStatus.textContent='';
  $('aiFollow').hidden=true;
  generate.hidden=!jd;
  generate.disabled=false;
  generate.textContent='生成 AI 解读';
  $('aiNotice').textContent='点击右上角「生成 AI 解读」，由 DeepSeek 结合公开作品集输出匹配依据、待核实项与面试追问（发送前请移除敏感信息）。';
}
$('matchResult').addEventListener('portfolio:matched',e=>reset(e.detail.jd));
$('jdInput').addEventListener('input',()=>{
  if(jd&&$('jdInput').value.trim()!==jd) reset('');
});
generate.onclick=async()=>{
  if(!jd||reportRequest) return;
  if(jd.length>6000){reportStatus.textContent='岗位描述超过 6000 字，请精简后重新匹配。';return}
  const controller=reportRequest=new AbortController();
  generate.disabled=true;
  generate.textContent='正在解读…';
  reportStatus.textContent='DeepSeek 正在对照岗位要求与项目经历…';
  try{
    const data=await request({mode:'report',jd},controller.signal);
    if(controller.signal.aborted) return;
    report=data;
    job=newThread();
    output.replaceChildren();
    for(const [k,label] of [['strength','匹配依据'],['gap','需要核实'],['question','面试追问']]) {
      const row=create('div','','ai-verdict-row');
      row.append(create('h4',label),create('p',data[k]));
      output.append(row);
    }
    const sourcesBox=$('aiReportSources');
    if(sourcesBox) {
      sourcesBox.replaceChildren();
      sources(sourcesBox,data.sources);
    } else {
      sources(output,data.sources);
    }
    const footer=$('aiReportFooter');
    if(footer) footer.hidden=false;
    $('aiFollow').hidden=false;
    $('matchResult')?.classList.add('has-ai-report');
    const badge=$('reportModeBadge');
    if(badge) badge.textContent='DeepSeek AI · 五维';
    $('aiNotice').textContent='DeepSeek 基于公开资料生成，仅供参考。';
    reportStatus.textContent='';
    generate.textContent='重新解读';
  }catch(err){
    if(controller.signal.aborted)return;
    errorMessage(reportStatus,err);
    if(report)reportStatus.prepend('已保留上次解读。');
    generate.textContent='重试解读';
  }finally{
    if(reportRequest===controller){reportRequest=null;generate.disabled=false}
  }
};
$('aiFollow').onclick=()=>show(job);

// Keep the mobile launcher clear of the portfolio's bottom hero action.
const heroAction=document.querySelector('.hero-lens-actions');
if(heroAction) new IntersectionObserver(([entry])=>{
  $('aiLaunch').classList.toggle('ai-compact',!entry.isIntersecting);
},{rootMargin:'0px 0px 120px'}).observe(heroAction);

// Gently rotate recruiter hook questions on the frosted-glass launcher pill.
const LAUNCHER_HOOKS=[
  '30 秒速览核心优势？',
  '怎么把设计规范做成 AI Skill？',
  '万机小程序 1 周是怎么改完的？',
  '聊聊从 0 到 1 的项目经验？'
];
const hookEl=$('aiHookText');
const launchBtn=$('aiLaunch');
if(hookEl&&launchBtn&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  let hookIdx=0, hookPaused=false;
  launchBtn.addEventListener('mouseenter',()=>{hookPaused=true;});
  launchBtn.addEventListener('mouseleave',()=>{hookPaused=false;});
  launchBtn.addEventListener('focus',()=>{hookPaused=true;});
  launchBtn.addEventListener('blur',()=>{hookPaused=false;});
  setInterval(()=>{
    if(hookPaused||chat.open||document.visibilityState!=='visible') return;
    hookEl.classList.add('is-fading');
    setTimeout(()=>{
      hookIdx=(hookIdx+1)%LAUNCHER_HOOKS.length;
      hookEl.textContent=LAUNCHER_HOOKS[hookIdx];
      hookEl.classList.remove('is-fading');
    },260);
  },4200);
}
