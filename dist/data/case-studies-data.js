// Generated from reviewed project records.
export const CASE_RECORDS = [
  {
    id: 'wanji-erp',
    slug: 'wanji-erp',
    order: 1,
    number: 1,
    title: '企业级 ERP 视觉升级',
    subtitle: '面向约 2000+ 企业客户的 PC 端核心经营系统，在不打断既有业务路径的前提下重构视觉层级、数据看板与库存列表体验。',
    summary: '重构工作台、销售与库存双环看板及高密度库存列表，约 1 个月完成交付。',
    cardSummary: '重构工作台、双环数据看板与库存列表体验。',
    category: 'ENTERPRISE ERP',
    type: 'ENTERPRISE ERP',
    role: 'UI 设计师（独立主导整套 PC 端 UI 视觉升级与交付）',
    scope: '企业版工作台 · 数据看板 · 库存列表 · 升级引导',
    status: '已交付开发 · 完整案例',
    contentStatus: '事实边界：本次改版聚焦视觉层级、信息密度与组件规范统一，不改变既有业务流程与交互逻辑；原产品服务约 2000+ 企业客户。',
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#dce8f6', '#f0f5fb', '#cbdcf0'],
    posterTheme: 'ribbon',
    imageKind: 'wide',
    heroImage: 'assets/cases/wanji-erp/cover.webp?v=20261216-v59.64',
    heroImageAlt: '万机管家企业版 ERP 改版后的工作台首页',
    heroCaption: '改版后的企业版工作台：重构浅色顶部导航、快捷菜单、销售指标卡、语义预警与库存双环分布图',
    poster: {
      src: 'assets/cases/wanji-erp/cover.webp?v=20261216-v59.64',
      alt: '万机管家企业版 ERP 改版后的工作台首页'
    },
    media: [
      {
        id: 'workbench-full',
        src: 'assets/cases/wanji-erp/workbench-full.webp',
        alt: '万机管家企业版工作台完整页面长图',
        caption: '企业版工作台完整视图（含快捷菜单、销售/库存/质检/维修/采购分析与机器状态看板，点击可放大查看）'
      },
      {
        id: 'compare-home',
        beforeImage: 'assets/cases/wanji-erp/compare-before.webp',
        afterImage: 'assets/cases/wanji-erp/compare-after.webp',
        caption: '拖动中间滑块对比：旧版高饱和深蓝顶栏与平铺数字卡片 vs 新版浅色降噪导航、快捷入口与清晰卡片层级'
      },
      {
        id: 'workbench-charts',
        src: 'assets/cases/wanji-erp/workbench-charts.webp',
        alt: '库存预警与在库在途双环形数据看板',
        caption: '库存预警与库存数据看板：将旧版零散数字块升级为在库/在途双环形分布图、金额汇总卡与占比明细'
      },
      {
        id: 'inventory-expanded',
        src: 'assets/cases/wanji-erp/inventory-expanded.webp',
        alt: '库存列表展开多条件筛选状态',
        caption: '库存列表（展开筛选态）：按业务频次排布 12 项筛选条件，突出「串号极速查」与顶部 4 项汇总指标'
      },
      {
        id: 'inventory-collapsed',
        src: 'assets/cases/wanji-erp/inventory-collapsed.webp',
        alt: '库存列表收起筛选后的大表格浏览状态',
        caption: '库存列表（收起筛选态）：一键折叠筛选区释放纵向视口，兼顾多字段扫码核对与批量操作效率'
      },
      {
        id: 'upgrade-modal',
        src: 'assets/cases/wanji-erp/upgrade-modal.webp',
        alt: '工作台视觉焕新公告弹窗',
        caption: '视觉焕新公告弹窗：在升级首屏轻量告知核心变化，避免企业老客户突然面对新界面产生困惑'
      },
      {
        id: 'upgrade-guide',
        src: 'assets/cases/wanji-erp/upgrade-guide.webp',
        alt: '顶部返回旧版渐进式引导气泡',
        caption: '顶部「返回旧版」渐进式引导：明确告知支持随时切回旧版，大幅降低 2000+ 存量企业用户的切换焦虑'
      }
    ],
    sections: [
      {
        id: 'background',
        number: '01',
        title: '项目背景与改版边界',
        description: '面向存量 B 端企业用户的视觉焕新，重点不是“推倒重做”，而是在熟悉路径里建立清晰的视觉秩序。',
        blocks: [
          {
            type: 'text',
            paragraphs: [
              '万机管家企业版 ERP 服务约 2000+ 二手 3C 与连锁经营企业，涵盖采购、仓储、销售、质检、维修与财务等高频后台场景。随着业务模块持续叠加，旧版界面逐渐出现顶栏蓝底压迫感强、卡片层级扁平、数据密度失衡和图标语言不统一等问题。',
              '本次升级由我独立主导整套 PC 端视觉方案与交付，周期约 1 个月。考虑到存量企业员工对现有菜单位置与操作习惯高度依赖，项目明确了核心边界：保持既有业务流程与交互逻辑稳定，集中解决视觉降噪、数据可读性、表格效率与新旧过渡体验四大痛点。'
            ]
          },
          {
            type: 'summary',
            label: 'DESIGN SCOPE & GOAL',
            text: '核心目标：用约 1 个月完成工作台首页、数据看板、库存列表与升级引导的高保真视觉升级并交付研发，让高频经营指标一眼可扫、重度表格更易浏览。'
          }
        ]
      },
      {
        id: 'workbench-compare',
        number: '02',
        title: '首页工作台：新旧视觉对比',
        description: '通过导航降噪、快捷入口重构与卡片层级梳理，让高频经营动作与核心指标在首屏形成自然视线动线。',
        blocks: [
          {
            type: 'compare',
            mediaId: 'compare-home'
          },
          {
            type: 'text',
            paragraphs: [
              '导航与空间降噪：去掉旧版高饱和深蓝通栏导航，改为浅色轻盈顶栏 + 胶囊激活态，并在左侧分离质检/维修工作台入口，把视觉重心真正还给页面数据本身。',
              '高频快捷菜单前置：整理新增采购单、销售发货出库、库存列表等 15 个高频动作，统一图标体积与风格，减少每日重复多级跳转。',
              '销售指标层级强化：由旧版“居中弱对比小蓝字”重构为“图标 + 左对齐加粗数值 + 环比趋势”，同类指标支持时间范围一键切换与长按拖动排序。'
            ]
          }
        ]
      },
      {
        id: 'data-viz',
        number: '03',
        title: '库存数据看板：从平铺数字到可视化分布',
        description: '把 15 个扁平数字方块重构成双环形分布图与语义预警卡，让管理者一眼识别库存结构与积压风险。',
        blocks: [
          {
            type: 'image',
            mediaId: 'workbench-charts'
          },
          {
            type: 'text',
            paragraphs: [
              '旧版库存看板把「待分货、待质检、维修中、未收货」等十余项状态平铺成等宽小方格，管理者必须逐格心算才能判断哪里出现积压。',
              '新版按业务视角拆分为「在库状态分布」与「在途状态分布」两组对称模块：顶部用汇总金额卡交代资金体量，下方以蓝/橙双色环形图直观呈现结构占比，右侧列出精确台数与百分比，配合上方红/橙/蓝三类语义预警卡，异常库存与超期未到货一目了然。'
            ]
          }
        ]
      },
      {
        id: 'inventory-table',
        number: '04',
        title: '库存列表：高密度筛选与表格浏览效率',
        description: '兼顾“多条件精准检索”和“大屏连续核对”两种高频工作态，减少来回滚动与误操作。',
        blocks: [
          {
            type: 'gallery',
            mediaIds: ['inventory-expanded', 'inventory-collapsed'],
            caption: '左：展开 12 项高频筛选并突出「串号极速查」；右：一键收起筛选区，首屏可多展示近一倍表格明细行'
          },
          {
            type: 'text',
            paragraphs: [
              '企业仓管与销售每天需围绕 IMEI、机器编号、供应商和状态进行高频检索。新版把多条件筛选区做成可展开/收起的独立卡片，并在常规灰色输入框中用暖橙描边突出「串号极速查」快捷入口。',
              '筛选区与表格之间新增独立的 4 项汇总指标带（在库数、采购总金额、总成本、均台成本），无论筛选是否收起都能随时核对当前结果体量；表格上方将批量打印、批量上架、批量改价等高频操作按主次分层排布，提升连续处理效率。'
            ]
          }
        ]
      },
      {
        id: 'rollout-guide',
        number: '05',
        title: '平滑过渡设计：降低老客户改版阻力',
        description: 'B 端改版最怕存量用户抵触，用“轻告知 + 可随时返回旧版”为上线灰度兜底。',
        blocks: [
          {
            type: 'gallery',
            mediaIds: ['upgrade-modal', 'upgrade-guide'],
            caption: '左：首次进入新版时的视觉焕新提示弹窗；右：指向顶栏「返回旧版」的渐进式气泡引导'
          },
          {
            type: 'text',
            paragraphs: [
              '面对 2000+ 已经形成肌肉记忆的企业老客户，如果直接强制切换新版容易引发大量客服咨询。因此在视觉升级方案之外，我同步设计了“焕新公告弹窗 + 顶部「返回旧版」气泡引导”两步过渡机制，让用户既能第一时间感知界面更清爽，又拥有随时回退的安全感，帮助产品团队平稳推进灰度上线。'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'wanji-ui-skill',
    slug: 'wanji-ui-skill',
    order: 2,
    number: 2,
    title: '设计系统与 AI Skill',
    subtitle: '把 Figma 三层设计基线打包为可执行的 Agent UI Skill（v2.2.0），打通设计出图、React + AntD 5 研发实现与 CI 自动机检闭环。',
    summary: '将万机经营平台 Figma 三层设计基线沉淀为可执行 AI UI Skill（v2.2.0），含 20 份规则文档、AntD 5 主题 Token 与自动机检脚本。',
    cardSummary: 'Figma 三层基线、AntD 5 主题 Token 与 AI 可执行 UI Skill。',
    category: 'DESIGN SYSTEM',
    type: 'DESIGN SYSTEM',
    role: 'UI 设计师（主导 Figma 设计基线建设与 AI UI Skill 打包落地）',
    scope: 'Token 规范 · 平台壳层 · 核心组件 · 5 套状态插画 · AI Skill & CI 机检',
    status: 'v2.2.0 已打包落地 · 完整案例',
    contentStatus: '事实边界：基线覆盖万机经营管理平台 PC Web 中后台 14 个业务模块与 366 条真实路由（107 已建、244 占位），聚焦设计母体到 React + AntD 5 研发实现的工程化闭环。',
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#e6def0', '#f2edf6', '#d6c9e8'],
    posterTheme: 'orbit',
    imageKind: 'wide',
    heroImage: 'assets/cases/wanji-ui-skill/cover.webp?v=20261216-v59.66',
    heroImageAlt: '万机经营平台设计基线颜色与基础 Token 体系',
    heroCaption: '万机经营平台设计基线（00-基础）：12 基础色、语义状态色与商务蓝色弥散规范',
    poster: {
      src: 'assets/cases/wanji-ui-skill/cover.webp?v=20261216-v59.66',
      alt: '万机经营平台设计基线颜色与基础 Token 体系'
    },
    media: [
      {
        id: 'skill-architecture',
        src: 'assets/cases/wanji-ui-skill/skill-architecture.webp',
        alt: '从 Figma 设计基线到 AI UI Skill 与 CI 自动机检的三层架构图',
        caption: 'wanji-design-baseline v2.2.0 工程闭环：从 Figma 三层设计基线到 20 份可执行规则文档、AntD 5 Token 与 CI 机检脚本'
      },
      {
        id: 'foundation-full',
        src: 'assets/cases/wanji-ui-skill/foundation-full.webp',
        alt: '万机经营平台 00-基础完整规范画板',
        caption: '00-基础完整基线（颜色 Token、Noto Sans SC 六级排版、间距与圆角、64/266/56 壳层尺寸与间距应用规范，点击可放大）'
      },
      {
        id: 'shell-overview',
        src: 'assets/cases/wanji-ui-skill/shell-overview.webp',
        alt: '01-平台壳层与万机塘经营概览范本页',
        caption: '01-平台壳层范本页（14 个业务模块顶栏 + 266px 侧栏 + 无页面级大标题 C6 决策 + 数据概览标准排布）'
      },
      {
        id: 'core-components',
        src: 'assets/cases/wanji-ui-skill/core-components.webp',
        alt: '02-组件库 25 个 Ant Design 4.x 核心组件母体',
        caption: '02-核心组件母体（25 个高频基础输入、表单控件、导航、表格、详情描述与弹层官方实例，严禁 detach 手画）'
      },
      {
        id: 'status-illustrations',
        src: 'assets/cases/wanji-ui-skill/status-illustrations.webp',
        alt: '全平台 5 套官方状态页蓝白 3D 插画体系',
        caption: '全平台统一 5 套状态页插画（暂无数据 / 搜索无结果 / 功能建设中 / 无访问权限 / 加载异常），统一承接 244 个待建占位路由'
      }
    ],
    sections: [
      {
        id: 'background',
        number: '01',
        title: '从静态规范到 AI 可执行 UI Skill',
        description: '设计规范最大的痛点不是“没画出来”，而是研发和 AI 写代码时读不到、不遵守。',
        blocks: [
          {
            type: 'text',
            paragraphs: [
              '万机经营管理平台覆盖 14 个核心业务模块、366 条真实菜单路由（其中 107 个已建页面、244 个待建占位）。随着团队引入 AI 辅助前端开发，传统的静态 Figma 规范经常在落地阶段走样：硬编码 hex 颜色、圆角和间距不统一、表格风格各自为战。',
              '为此我将整套 Figma 三层设计基线（00-基础 / 01-平台壳层 / 02-组件）结构化沉淀为标准 Agent Skill 包（wanji-design-baseline v2.2.0），包含 1 份 SKILL.md 入口、20 份场景规则文档、8 类页面蓝图、AntD 5 主题配置文件与自动化机检脚本，让设计师、前端研发和 AI 编码助手共享同一份“唯一事实源”。'
            ]
          },
          {
            type: 'summary',
            label: 'KEY DELIVERABLES',
            text: '核心产物：Figma 3 页设计基线 + wanji-design-baseline v2.2.0 技能包（20 份规则文档 + CSS/AntD5/ECharts 主题代码 + 5 套状态插画 + check_baseline.py CI 校验脚本）。'
          }
        ]
      },
      {
        id: 'foundations',
        number: '02',
        title: '基础 Token 与「四层最小覆盖」原则',
        description: '设计以 Ant Design 4.x 官方组件为母体，生产以 AntD 5 Theme Token 实现，只做必要覆盖以控制维护成本。',
        blocks: [
          {
            type: 'image',
            mediaId: 'foundation-full'
          },
          {
            type: 'text',
            paragraphs: [
              '颜色严格收敛为「12 基础色 + 7 壳层色 + 8 数据可视化系列色」：内容区保持纯白底（#FFFFFF）降低高密度办公疲劳，品牌蓝（#1677FF）克制地仅用于品牌识别、选中态、主操作与关键数据，顶部仅做轻盈淡蓝弥散（#F2F7FF）。',
              '排版锁定 Noto Sans SC 六级节奏（Display 32/44 仅给首屏关键经营数字，避免大字泛滥），间距严格走 4/8/12/16/24/32 体系（卡片间 12px、卡片内 16px、区块间 24px），容器圆角统一 8px、控件圆角统一 6px，从根源消灭视觉碎裂感。'
            ]
          }
        ]
      },
      {
        id: 'platform-shell',
        number: '03',
        title: '平台壳层与关键架构决策（C4–C6）',
        description: '通过 366 条线上真实路由踏勘，把“壳层跟基线、骨架跟线上”的冲突规则写进文档，形成可复制范本页。',
        blocks: [
          {
            type: 'image',
            mediaId: 'shell-overview'
          },
          {
            type: 'text',
            paragraphs: [
              '统一锁定平台壳层骨架：顶栏 Header 64px、品牌区与侧栏展开态 266px（收起态 56px）、面包屑条 56px、内容边距 12px，同时硬约束内容区必须采用 flex: 1 自适应，禁止写死 1602/1920 像素宽。',
              '沉淀 6 条关键平台级决策：纯白卡面 + 8px 圆角（C4）、全站表头统一 #F8F8F8 配贯穿竖线 #E5E6EB（C5）、以及极具 B 端效率思维的 C6 决策——取消冗余的页面级大标题，把定位交给面包屑与侧栏，主操作直接并入面包屑/工具条，为数据看板和长表格多释放一行黄金首屏高度。'
            ]
          }
        ]
      },
      {
        id: 'components-states',
        number: '04',
        title: '核心组件母体与 5 套官方状态页体系',
        description: '业务图标统一 IconPark 线性规范，并用 5 套蓝白 3D 状态插画统一承接全站空态、异常与 244 个待建路由。',
        blocks: [
          {
            type: 'image',
            mediaId: 'core-components'
          },
          {
            type: 'image',
            mediaId: 'status-illustrations'
          },
          {
            type: 'text',
            paragraphs: [
              '在 Figma 02-组件页沉淀 25 个高频核心官方组件实例与经营概览业务规范组件，明确「只做实例覆盖、严禁 detach 手画控件」的硬约束；全站业务图标统一采用 IconPark 线性（outline，16/20/24px），选中态只变色不切面性，保持视觉轻盈统一。',
              '针对线上实测发现的 244 个待建菜单占位页及常见空态/无权限/加载失败场景，统一输出 5 套风格一致的状态插画与 HTML 状态页模板（state-page.html / state-building.html），彻底告别零散杂乱的占位文案。'
            ]
          }
        ]
      },
      {
        id: 'workflows-ci',
        number: '05',
        title: '三条闭环工作流与自动化机检验收',
        description: '不只做“好看的规范文档”，更用主题代码和 Python 校验脚本把设计评审变成可自动执行的工程约束。',
        blocks: [
          {
            type: 'text',
            paragraphs: [
              '工作流 A（Figma 出图）：基于 30 秒事实表、壳层复制与 8 类页面蓝图（含需求管理 14 页完整规格示例），设计出 1440 / 1920 双帧并输出结构化页面规格书。',
              '工作流 B（React + AntD 5 研发实现）：直接向开发交付 wanji-tokens.css、wanji-antd5-theme.ts 与 wanji-chart-theme.js 三份可执行主题资产，前端只需接入 ConfigProvider 与 var(--wj-*) 变量即可 1:1 对齐设计基线。',
              '工作流 C（评审与 CI 机检）：沉淀 11 条高频误用对照与评审清单，配套 scripts/check_baseline.py --strict 脚本自动扫描业务代码中的表外色、遗留 AntD 默认蓝（#1890FF）、错误圆角与字号违规，让设计规范真正拥有工程执行力。'
            ]
          },
          {
            type: 'summary',
            label: 'ENGINEERING IMPACT',
            text: '设计基线从“靠人肉走查的文档”升级为“AI 助手可直接读取、前端可直接引入 Theme Token、CI 可自动拦截违规”的工程化设计系统。'
          }
        ]
      }
    ]
  },
  {
    id: 'wanji-app',
    slug: 'wanji-app',
    order: 3,
    number: 3,
    title: '万机掌柜移动 App',
    summary: '独立主导整体 UI 体系与组件库，覆盖库存、开单、出库与售后等核心模块。',
    cardSummary: '移动端库存、开单、出库与组件体系建设。',
    category: 'MOBILE PRODUCT',
    type: 'MOBILE PRODUCT',
    status: '案例整理中 · 即将公开',
    published: true,
    detailReady: false,
    palette: ['#dcebe6', '#edf3ed', '#cdd8d3'],
    posterTheme: 'ribbon',
    imageKind: 'portrait',
    media: [],
    sections: []
  },
  {
    id: 'chaozhanggui-saas',
    slug: 'chaozhanggui-saas',
    order: 4,
    number: 4,
    title: '餐饮 SaaS 管理系统',
    summary: '参与从 0 到 1 多端产品建设，涵盖后台、收银、库存进销存与桌台点单。',
    cardSummary: '多端进销存、桌台管理与扫码点单体验。',
    category: 'SAAS SYSTEM',
    type: 'SAAS SYSTEM',
    status: '案例整理中 · 即将公开',
    published: true,
    detailReady: false,
    palette: ['#f0dfd2', '#f8eee6', '#e7cdbd'],
    posterTheme: 'orbit',
    imageKind: 'wide',
    media: [],
    sections: []
  },
  {
    id: 'private-mall',
    slug: 'private-mall',
    order: 5,
    number: 5,
    title: '私域商城小程序',
    summary: '独立负责全站 UI 与按钮交互动效，串通许愿、选品、下单与设备回收路径。',
    cardSummary: '许愿、商品浏览、下单与设备回收链路。',
    category: 'MINI PROGRAM',
    type: 'MINI PROGRAM',
    status: '案例整理中 · 即将公开',
    published: true,
    detailReady: false,
    palette: ['#eee0ea', '#f7edf4', '#e4cedf'],
    posterTheme: 'ribbon',
    imageKind: 'portrait',
    media: [],
    sections: []
  },
  {
    id: 'recycling-order-app',
    slug: 'recycling-order-app',
    order: 6,
    number: 6,
    title: '二手回收交易平台',
    summary: '独立负责从 0 到 1 移动端 UI，梳理发布线索、接单上门、结算与超时状态链。',
    cardSummary: '回收线索、接单、上门与订单状态设计。',
    category: 'MOBILE PRODUCT',
    type: 'MOBILE PRODUCT',
    status: '案例整理中 · 即将公开',
    published: true,
    detailReady: false,
    palette: ['#d8e8ee', '#edf4f4', '#c6dce2'],
    posterTheme: 'orbit',
    imageKind: 'portrait',
    media: [],
    sections: []
  },
  {
    id: 'enterprise-finance',
    slug: 'enterprise-finance',
    order: 7,
    number: 7,
    title: '企业后台财务原型',
    summary: '围绕超管财务操作、权限边界与经营审计，设计可核对的管理流程与原型。',
    cardSummary: '财务流程、权限隔离与经营管理原型。',
    category: 'PRODUCT DESIGN',
    type: 'PRODUCT DESIGN',
    status: '案例整理中 · 即将公开',
    published: true,
    detailReady: false,
    palette: ['#ece4d9', '#f5f0e9', '#ded2c4'],
    posterTheme: 'ribbon',
    imageKind: 'wide',
    media: [],
    sections: []
  },
  {
    id: 'store-prototypes',
    slug: 'store-prototypes',
    order: 8,
    number: 8,
    title: '门店补货与预警原型',
    summary: '结合销售数据与库存规则，设计可解释的智能补货建议与首页预警联动方案。',
    cardSummary: '智能补货规则与首页预警联动产品方案。',
    category: 'PRODUCT DESIGN',
    type: 'PRODUCT DESIGN',
    status: '案例整理中 · 即将公开',
    published: true,
    detailReady: false,
    palette: ['#e2e9df', '#f0f4ed', '#d0ddca'],
    posterTheme: 'orbit',
    imageKind: 'wide',
    media: [],
    sections: []
  }
];
