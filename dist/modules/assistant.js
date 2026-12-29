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

const FALLBACK_UNKNOWN = '这部分在作品集里没有写，你可以直接联系雅卉问。';

const ORCHESTRATION_SOURCE = [{ title: 'AI 协作与任务调度平台', href: '/projects/ai-ticket-platform/' }];
const RECYCLING_SOURCE = [{ title: '二手数码线索交易平台', href: '/projects/recycling-order-app/' }];

const RECYCLING_QA = [
  {
    match: /(?:回收接单侠|二手数码|线索交易).*(?:职责|负责|分工|产品经理|贡献)|(?:成交|入库).*解耦|(?:机型|型号).*差异核对/i,
    answer: '在「二手数码线索交易平台（回收接单侠）」项目中，产品经理提供基础业务方案和原型，雅卉负责 UI/UX 设计：完善交互逻辑、补齐五种订单状态与超时/电话未打通/线索被抢等异常场景、统一订单详情骨架并确定金黄色经营激励视觉方向。她还主动提出两项业务级优化：一是将确认成交与 ERP 入库解耦，支持暂不入库后在详情补录，减轻上门现场操作负担；二是补齐实际回收机型差异核对与二次确认，同时留存原线索与实收双型号记录。',
    sources: RECYCLING_SOURCE
  },
  {
    match: /(?:回收接单侠|二手数码|线索交易).*(?:ai|AI|3D|插画|组件|一致性|2\s*天|两天|交付|周期)/i,
    answer: '该项目在 2 天内完成了完整设计交付（含设计、产品评审、修改及定稿）。雅卉负责理解需求、完善交互、定义页面骨架与视觉规范；AI 辅助基于原型生成初版 UI、生成 3D 插画及图标（并非本人手工建模）并搭建 Figma 组件变体。针对跨页风格不统一和 3D 插画风格漂移两个问题，她通过提供参考图约束风格、固定颜色/字体/间距/圆角规范并建立统一组件库复用加以解决。',
    sources: RECYCLING_SOURCE
  },
  {
    match: /(?:回收接单侠|二手数码|线索交易).*(?:用户|数据|上线|效果|转化|增长|多少人)/i,
    answer: '「二手数码线索交易平台（回收接单侠）」是面向二手数码商家的 B 端移动端产品，已正式上线，该新业务功能的实际使用人数为 3,000+（非原有 APP 总用户数），2 天完成完整设计交付。目前作品集中不含增长率、转化率或效率提升比例。',
    sources: RECYCLING_SOURCE
  },
  {
    match: /(?:回收接单侠|二手数码线索交易平台|二手回收交易平台)/i,
    answer: '「二手数码线索交易平台（回收接单侠）」是面向二手数码商家的 B 端移动端产品，已正式上线，实际使用用户 3,000+。产品经理提供基础业务方案与原型，雅卉负责 UI/UX 设计、统一五态订单详情骨架、提出成交与入库解耦及实际回收机型差异核对优化，并借助 AI 辅助生成初版 UI、3D 插画与组件库，2 天完成完整设计交付。',
    sources: RECYCLING_SOURCE
  }
];

const ORCHESTRATION_QA = [
  {
    // Q02 为什么要做这个平台
    match: /(?:为什么|为何).*(?:做|搭建|开发).*(?:这个平台|调度台|调度平台|协作平台|工单平台)/i,
    answer: '雅卉日常需要同时使用多个 AI 工具。过去需要反复切换软件、复制指令、同步结果和协调验收。她希望通过统一入口减少重复操作与沟通成本，同时掌握任务的真实执行状态。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q05 是不是 AI 自己设计的 / 做的
    match: /(?:是不是|是否).*(?:ai|AI).*(?:自己|自行|自动).*(?:设计|做|开发|完成)/i,
    answer: '不是。核心产品构想、功能架构和业务规则均由雅卉提出。AI 根据她的需求完成初版实现，她再通过实际使用发现问题并持续推动迭代。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q06 她会独立编写代码吗
    match: /(?:独立|自己).*(?:写代码|编写.*代码|全栈|编码)|会.*(?:编写|写).*(?:这个平台|调度).*(?:代码)/i,
    answer: '这个项目不代表她独立编写了全部代码。她主要负责产品设计、需求定义、开发指令及结果验收，通过 AI 辅助完成技术实现。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q04 她负责了哪些产品设计 / 在这个项目中负责什么
    match: /^(?!.*(?:餐饮|saas|erp|万机|小程序|法庭|客服|门店|app|skill|组件库))(?:(?:她|雅卉)负责了?(?:什么|哪些)(?:产品设计|工作|内容)?[？?]?$|(?:这个项目|这个平台|调度台|调度平台|协作平台|工单平台).*(?:负责(?:了)?(?:什么|哪些)|承担)|(?:她|雅卉)在(?:这个项目|这个平台|调度台|协作平台).*(?:负责|承担))/i,
    answer: '她独立负责产品构想、信息架构、功能划分、任务流转机制、AI 角色分工、UI/UX 设计、开发指令、测试及最终验收。程序实现由 AI 辅助完成。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q12 为什么要人工验收
    match: /(?:为什么|为何).*(?:保留)?人工验收|人工验收.*(?:原因|作用|为什么)/i,
    answer: '技术验收不能完全替代设计判断和实际业务验证。设计类任务默认需要人工确认，简单低风险修改可根据任务配置免人工验收。她更重视真实完成度，而不是表面的自动化程度。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q11 为什么要让不同 AI 交叉验收
    match: /(?:为什么|为何).*交叉验收|交叉验收.*(?:怎么|原因|作用)/i,
    answer: 'AI 执行完成不代表交付结果符合要求。由另一个 AI 进行技术检查，可以发现部分实现问题，再通过人工验收确认最终结果。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q14 为什么要保留返工历史 / 折叠
    match: /(?:为什么|为何).*(?:保留)?返工历史|返工历史.*(?:折叠|收起|原因)/i,
    answer: '为了追溯修改过程、避免 AI 重复犯错，同时能明确每轮返工的原因和实际处理结果。历史记录默认折叠，避免影响当前任务阅读。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q13 任务失败或验收不通过怎么处理
    match: /(?:任务|执行).*(?:失败|报错|不通过).*(?:怎么|如何)处理|验收不通过.*(?:怎么|如何)/i,
    answer: '将任务退回原执行阶段，继续在同一工单内修改，保留每轮返工原因、修改要求和验收记录，而不是不断创建新的重复任务。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q25 是否已经完全自动化
    match: /(?:已经|是否|是不是)?完全自动化|自动化.*程度/i,
    answer: '没有。平台目前可以完成多项任务的调度、执行、技术验收与返工协调，但仍受电脑控制授权、AI 工具状态和中断恢复能力限制，并保留人工验收环节。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q19 实际提升了多少效率 / 有什么效果
    match: /(?:实际)?提升了?多少效率|(?:这个平台|调度台|协作平台).*(?:有什么效果|实际效果|效率提升)/i,
    answer: '结合她的初期使用体验，平台减少了软件切换、重复指令传递和沟通成本，也让任务进度与返工过程更容易掌握。目前没有经过长期统计的量化效率数据。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q21 当前还有哪些不足 / 局限
    match: /^(?!.*(?:餐饮|saas|erp|万机|小程序|法庭|客服|门店|app|skill|组件库))(?:当前|目前|这个项目|这个平台|调度台|协作平台).*(?:还有)?(?:哪些|什么)?(?:不足|局限|缺点|问题)(?:吗)?[？?]?$/i,
    answer: '最明确的两个问题是电脑控制需要频繁授权，以及任务中断后仍需手动恢复。她尝试过改善自动恢复，但目前尚未完全实现。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q22 后续准备怎么优化
    match: /(?:后续|下一步|未来|接下来).*(?:怎么|准备|计划)?(?:优化|改进|迭代)|群聊意图识别/i,
    answer: '建议方向是改善任务执行连续性、异常反馈与恢复机制，同时优化群聊意图识别，区分新建任务、查询进度、补充需求和返工等行为，减少无效工单及重复执行。这些不是已经实现的功能。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q07 如何连接多个 AI
    match: /(?:如何|怎么)连接.*(?:多个\s*ai|ai)|(?:是不是|是否).*(?:api|API).*(?:调度|框架)/i,
    answer: '目前主要依赖 Muse 的电脑控制能力，操作雅卉已有的 ChatGPT、Gemini、Codex 等 AI 工具，进行任务分配、执行协调和状态同步。并非通过她自己开发的独立模型 API 调度框架实现。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q08 不同 AI 如何分工
    match: /(?:不同\s*ai|多个\s*ai|各\s*ai).*(?:如何|怎么)分工|ai.*角色分工/i,
    answer: '她根据日常使用经验定义角色。Muse 负责调度，ChatGPT 用于分析与文案，Gemini 用于设计实现及网站修改，Codex 用于代码修改和技术验收，Figma AI 用于设计稿相关工作。这些角色可以按任务调整。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q09 为什么要分为群聊、任务和我的 AI
    match: /(?:为什么|为何).*(?:群聊.*任务|分为?群聊)|群聊.*任务.*我的\s*ai/i,
    answer: '群聊负责自然语言沟通与任务反馈；任务模块负责结构化的进度、状态和历史管理；我的 AI 用于配置成员和职责。这样可以避免交流信息与管理信息混在一起。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q10 为什么需要五个任务阶段
    match: /(?:为什么|为何).*(?:五个|5\s*个).*(?:阶段|状态)|五阶段.*(?:原因|设计)/i,
    answer: '因为笼统的进行中无法说明任务卡在什么环节。她将派单、执行、技术验收、人工验收和完成分别定义，方便识别当前阶段、责任人及下一步动作。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q15 如何保证任务进度可信
    match: /(?:如何|怎么)保证.*进度可信|任务进度.*(?:怎么算|计算|百分比)/i,
    answer: '她提出通过可验证的子任务完成情况计算进度。如果无法计算，就只展示执行中，不允许使用虚构的百分比。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q16 异常处理机制
    match: /^(?!.*(?:餐饮|saas|erp|万机|小程序|法庭|客服|门店|app)).*(?:(?:这个平台|调度台|协作平台).*异常|异常(?:处理)?机制|有哪些异常状态)/i,
    answer: '任务管理中考虑了 AI 离线、额度耗尽、等待授权、执行失败及超时等状态。目标是让用户明确任务停在哪里、为什么停下。目前尚未实现所有异常的自动恢复。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q17 如何设计和开发这个项目
    match: /(?:如何|怎么).*(?:设计|开发).*(?:这个项目|调度台|协作平台)|有没有.*(?:prd|原型)/i,
    answer: '她没有先制作完整的传统 PRD 或高保真原型，而是直接向 AI 描述产品构想，先实现可用初版，再通过真实任务发现问题，逐步完善功能、业务规则和交互体验。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q18 用了多长时间
    match: /(?:这个项目|调度台|协作平台).*(?:用了多长时间|多久|工时|花了几小时)/i,
    answer: '2026 年 12 月 28 日上午搭建出可用版本，下午已投入个人实际工作使用，后续仍在持续迭代。暂无更精确的工时统计。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q20 真实使用场景
    match: /(?:这个平台|调度台|协作平台)?.*(?:真实)?使用场景|用它做过哪些/i,
    answer: '她已将平台用于个人网站修改、Harper AI 知识库整理以及 Figma 宣传策划修改等任务，通过实际工作验证任务执行与交叉验收流程。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q23 是否商业化
    match: /(?:这个项目|这个平台|调度台|协作平台).*商业化/i,
    answer: '现阶段主要服务雅卉自己的工作场景，目标是提升个人工作效率。暂无明确的商业化计划。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q03 公司项目还是个人项目
    match: /(?:公司项目|个人项目).*(?:还是|吗)|(?:这个项目|调度台|协作平台).*(?:公司|个人)项目/i,
    answer: '这是雅卉自主构思和设计的个人项目，主要服务自己的日常工作，不是公司的正式产品。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q24 体现了她的什么能力
    match: /(?:这个项目|这个平台|调度台|协作平台).*体现.*(?:什么)?能力/i,
    answer: '主要体现了真实问题发现、产品定义、复杂业务流程梳理、UI/UX 设计、AI 工具协作及持续迭代能力。她不仅完成设计，还把产品投入实际工作进行验证。',
    sources: ORCHESTRATION_SOURCE
  },
  {
    // Q01 这个 AI 协作平台是什么
    match: /(?:ai\s*协作|任务调度平台|总调度台|工单平台).*(?:是什么|介绍|讲讲)?/i,
    answer: '这是雅卉自主构思、独立设计并借助 AI 开发的个人效率工具。它将多个 AI 工具统一到一个任务调度入口，支持任务执行、技术验收、返工及人工确认。',
    sources: ORCHESTRATION_SOURCE
  }
];

const CONFIRMED_CHAT = [
  {
    match: /^(?:请)?(?:用\s*)?30\s*秒.*(?:核心)?优势|(?:她的?|雅卉的?)?核心优势(?:是什么|有哪些)?[？?]?$|30\s*秒介绍/i,
    answer: '马弘雅卉有 5 年+ UI/UX 设计与产品实践经验，历任 UI 设计师、UI 设计主管（管理两名设计师），后在现公司由 UI/UX 设计师转岗 FDE，深入一线业务与 AI 工具落地。核心优势是 B 端与多端产品设计：做过 2000+ 存量企业客户的 PC 端 ERP 视觉升级，1 周内搭出 UI 基线供研发复用；沉淀约 25 类组件的设计系统与 AI 辅助设计协作实践（组件使用率 85%）；也参与餐饮 SaaS、连锁门店 App、小程序等从 0 到 1 或视觉升级项目。',
    sources: [{ title: '企业级 ERP 视觉升级', href: '/projects/wanji-erp/' }, { title: '设计系统与 AI Skill', href: '/projects/wanji-ui-skill/' }]
  },
  {
    match: /(?:设计规范|规范|组件库|设计系统).*(?:ai\s*skill|ui\s*skill|skill)|(?:ai\s*skill|ui\s*skill|skill).*(?:设计规范|规范|怎么做|怎么做出来|如何|搭建|封装|落地|使用率|组件)|怎么把.*(?:做成|封装成|变成).*skill|组件使用率/i,
    answer: '雅卉先自主建立 Figma 设计基线与组件库，将基础、组件、布局及交互规范整理成结构化规则，再借助 AI 封装为 Skill。\n\n她使用真实业务页面验证生成效果，将发现的问题反向沉淀到 Skill，同时补齐组件库，形成双向迭代机制。最终打包交付研发并组织培训，目前已应用于多个内部平台，组件使用率达到 85%。',
    sources: [{ title: '设计系统与 AI Skill', href: '/projects/wanji-ui-skill/' }]
  },
  ...RECYCLING_QA,
  ...ORCHESTRATION_QA,
  {
    match: /(?:工作经历|任职经历|履历|经历|目前.*职位|当前.*职位|转岗|fde|设计主管|带.*团队|管理.*设计师|腾为|超掌柜|腾宇)/i,
    answer: '她有 5 年+ B 端与多端产品设计经验：2026.07 至今在西安腾为由 UI/UX 设计师转岗 FDE，负责 ERP 与多端体验设计、一线业务需求分析、产品方案设计、UI Skill 与 AI 工具落地；2022.05—2026.07 在陕西超掌柜由 UI 设计师晋升 UI 设计主管，参与餐饮 SaaS 从 0 到 1 建设并管理两名设计师；2021.06—2022.05 在西安腾宇任 UI 设计师。',
    sources: [{ title: '企业级 ERP 视觉升级', href: '/projects/wanji-erp/' }, { title: '餐饮 SaaS 管理系统', href: '/projects/chaozhanggui-saas/' }]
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
    match: /(?:设计规范|规范|组件库|设计系统).*(?:skill)?|ai\s*skill|ui\s*skill|组件使用率/i,
    answer: CONFIRMED_CHAT[1].answer,
    sources: CONFIRMED_CHAT[1].sources
  },
  ...RECYCLING_QA,
  ...ORCHESTRATION_QA,
  {
    match: /skill|规范|组件库|设计系统/i,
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
  let answer = typeof data?.answer === 'string' ? data.answer.trim() : '';
  if (!answer) return data;
  if (/三段正式职位均为\s*UI\s*设计师/.test(answer)) {
    answer = answer.replace(/三段正式职位均为\s*UI\s*设计师(?:，兼做部分产品设计)?/g, '历任 UI 设计师、UI 设计主管，并在现公司由 UI/UX 设计师转岗 FDE');
  }
  if (/公开资料未说明/.test(answer)) {
    const noSources = !Array.isArray(data?.sources) || data.sources.length === 0;
    if (noSources || /^(?:关于[^，。！？]*[，,])?公开资料未说明/.test(answer)) {
      return { answer: FALLBACK_UNKNOWN, sources: [] };
    }
    return {
      ...data,
      answer: answer.replace(/公开资料未说明/g, '这部分在作品集里没有写，你可以直接联系雅卉问')
    };
  }
  if (/公开资料/.test(answer)) {
    answer = answer
      .replace(/这个公开资料里没有写/g, '这部分在作品集里没有写')
      .replace(/公开资料里没有写/g, '作品集里没有写')
      .replace(/公开资料/g, '作品集资料');
  }
  return { ...data, answer };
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
  if(sub) sub.textContent=follow?'已带入当前岗位 JD 上下文，支持继续追问':'基于作品集与真实经历回答';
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
let mobilePeekTimer = 0;
function clearMobilePeek() {
  if (mobilePeekTimer) { clearTimeout(mobilePeekTimer); mobilePeekTimer = 0; }
  if (launchBtn) delete launchBtn.dataset.mobilePeek;
}
if (launchBtn && window.matchMedia('(max-width: 760px)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  mobilePeekTimer = setTimeout(() => {
    if (chat?.open) return;
    launchBtn.dataset.mobilePeek = 'true';
    mobilePeekTimer = setTimeout(clearMobilePeek, 3200);
  }, 450);
}
$('aiLaunch').onclick=()=>{ clearMobilePeek(); show(general); };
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
  status.textContent='正在 AI 分析回答…';
  setAvatarState('thinking');
  draw();
  try{
    const directConfirmed = current !== job
      ? (CONFIRMED_CHAT.find((item) => item.match.test(question)) || (RESTRICTED_CHAT_RE.test(question) ? { answer: FALLBACK_UNKNOWN, sources: [] } : null))
      : null;
    if (directConfirmed) {
      await new Promise((r) => setTimeout(r, 220));
      if (controller.signal.aborted) return;
      Object.assign(turn, { answer: directConfirmed.answer, sources: directConfirmed.sources });
      status.textContent='';
      current.draft='';
      chatRequest=null;
      input.readOnly=false;
      $('aiSend').disabled=false;
      draw();
      setAvatarState('answering', 2800);
      return;
    }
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
    push('unmet', r.normalized_requirement || r.raw_text, r.explanation || '作品集资料中未满足该项要求。');
  }
  for (const r of reqs.filter(x => x.status === 'pending')) {
    push('pending', r.normalized_requirement || r.raw_text, r.explanation || '作品集未明确说明，建议面试核实。');
  }
  for (const r of reqs.filter(x => x.status === 'supported')) {
    const firstProof = r.matched_evidence?.[0]?.title ? `关联经历：${r.matched_evidence[0].title}。${r.explanation || ''}` : (r.explanation || '作品集与经历中有对应实践支持。');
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
  { match: /法庭/i, title: '小小法庭体验设计', href: '/projects/xiao-fa-ting/' },
  { match: /调度台|AI\s*协作|任务调度|多\s*AI/i, title: 'AI 协作与任务调度平台', href: '/projects/ai-ticket-platform/' },
  { match: /回收接单侠|二手数码|线索交易|二手回收/i, title: '二手数码线索交易平台', href: '/projects/recycling-order-app/' },
  { match: /银收客|双端小程序|拍照数签|耗材\s*BOM/i, title: '银收客 · 餐饮双端小程序', href: '/projects/yinshouke-miniprogram/' }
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
  if ($('evidenceMeta')) $('evidenceMeta').textContent = '正在对照作品集与真实经历…';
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
    ? `作品集资料支持 ${localResult.matchedItems.length} 项岗位要求，涵盖：${localResult.matchedItems.slice(0, 4).map(cleanMd).join('、')}${localResult.matchedItems.length > 4 ? '等' : ''}。`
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
  $('aiNotice').textContent = '基于作品集与真实经历生成，仅供参考。';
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
  $('aiNotice').textContent = '基于作品集与真实经历生成，仅供参考。';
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
