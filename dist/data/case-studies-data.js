// Generated from reviewed project records.
export const CASE_RECORDS = [
  {
    id: 'wanji-erp',
    slug: 'wanji-erp',
    order: 1,
    number: 1,
    title: '企业级 ERP 视觉升级',
    subtitle: '面向 2000+ 企业客户的 PC 端核心经营系统，在不改变既有业务路径的前提下，重构视觉层级、数据看板与库存列表。',
    summary: '1 周搭建 UI 设计基线并输出核心页面与框架范本，其余页面交由研发按基线复用落地。',
    cardSummary: '重构工作台、双环数据看板与库存列表体验。',
    category: 'ENTERPRISE ERP',
    type: 'ENTERPRISE ERP',
    role: 'UI 设计师（1 周搭建 UI 设计基线 + 核心范本输出）',
    scope: '工作台 · 数据看板 · 库存列表 · 升级引导',
    status: '2000+ 企业客户 · 研发按基线复用落地',
    contentStatus: '',
    explicitMedia: true,
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#dce8f6', '#f0f5fb', '#cbdcf0'],
    ambient: '#7fa4d8',
    posterTheme: 'ribbon',
    imageKind: 'wide',
    heroImage: 'assets/cases/wanji-erp/cover.webp?v=20261216-v59.64',
    heroImageAlt: '万机管家企业版 ERP 改版后的工作台首页',
    heroCaption: '',
    poster: {
      src: 'assets/cases/wanji-erp/cover.webp?v=20261216-v59.64',
      alt: '万机管家企业版 ERP 改版后的工作台首页'
    },
    media: [
      {
        id: 'compare-home',
        beforeImage: 'assets/cases/wanji-erp/compare-before.webp?v=20261216-v59.72',
        afterImage: 'assets/cases/wanji-erp/compare-after.webp?v=20261216-v59.72',
        caption: ''
      },
      {
        id: 'workbench-charts',
        src: 'assets/cases/wanji-erp/workbench-charts.webp',
        alt: '库存预警与在库在途双环形数据看板',
        caption: ''
      },
      {
        id: 'inventory-expanded',
        src: 'assets/cases/wanji-erp/inventory-expanded.webp',
        alt: '库存列表展开多条件筛选状态',
        caption: ''
      },
      {
        id: 'inventory-collapsed',
        src: 'assets/cases/wanji-erp/inventory-collapsed.webp',
        alt: '库存列表收起筛选后的大表格浏览状态',
        caption: ''
      },
      {
        id: 'upgrade-modal',
        src: 'assets/cases/wanji-erp/upgrade-modal.webp?v=20261216-v59.73',
        alt: '工作台视觉焕新公告弹窗',
        caption: ''
      },
      {
        id: 'upgrade-guide',
        src: 'assets/cases/wanji-erp/upgrade-guide.webp',
        alt: '顶部返回旧版渐进式引导气泡',
        caption: ''
      }
    ],
    sections: [
      {
        id: 'background',
        number: '01',
        title: '项目背景与提效方式',
        description: '面向 2000+ 存量企业客户的视觉焕新：不改变既有业务习惯，用设计基线撬动整站研发高效落地。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / 现状痛点',
                title: '深蓝压迫 · 信息难扫',
                text: '随业务模块持续叠加，旧版出现高饱和蓝顶栏压迫感强、卡片层级扁平、数据密度失衡等问题。'
              },
              {
                tag: '02 / 改版边界',
                title: '不动路径 · 专注降噪',
                text: '存量企业员工对原菜单与流程已形成肌肉记忆，本次严格保持业务路径不变，聚焦视觉层级与浏览效率。'
              },
              {
                tag: '03 / 交付提效',
                title: '1 周基线 · 研发复用',
                text: '用 1 周完成统一 UI 设计基线搭建，并输出核心页面与典型框架范本，其余页面交由研发按基线直接复用落地。'
              }
            ]
          }
        ]
      },
      {
        id: 'workbench-compare',
        number: '02',
        title: '首页工作台：新旧视觉对比',
        description: '拖动中间滑块，直观对比顶栏降噪、快捷入口与核心销售卡片的视觉层级变化。',
        blocks: [
          {
            type: 'compare',
            mediaId: 'compare-home'
          },
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '导航与空间降噪',
                title: '浅色轻盈顶栏 + 胶囊激活态',
                text: '去掉旧版高饱和深蓝通栏，把视觉重心交还给经营数据；左侧独立出质检与维修工作台入口。'
              },
              {
                tag: '高频动作与指标重构',
                title: '15 项快捷入口 + 环比趋势卡片',
                text: '统一高频入口图标风格，销售数据由弱对比小蓝字升级为左对齐加粗数值与环比趋势，一眼可扫。'
              }
            ]
          }
        ]
      },
      {
        id: 'data-viz',
        number: '03',
        title: '库存看板：从平铺数字到双环分布',
        description: '把十余个等宽数字格升级为在库 / 在途双环分布图与语义预警卡，异常积压一眼定位。',
        blocks: [
          {
            type: 'image',
            mediaId: 'workbench-charts',
            hideCaption: true
          },
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '可视化占比分布',
                title: '在库 / 在途蓝橙双环对称拆分',
                text: '告别旧版逐格心算，顶部先交代采购金额与总成本体量，下方以环形占比 + 明细列表清晰呈现结构。'
              },
              {
                tag: '风险预警前置',
                title: '红 / 橙 / 蓝三类语义预警卡',
                text: '配件不足、超时未到货与仅出库超期按风险等级分色呈现，点击卡片直达处理列表。'
              }
            ]
          }
        ]
      },
      {
        id: 'inventory-table',
        number: '04',
        title: '库存列表：筛选展开与收起交互',
        description: '兼顾多条件精准检索与大屏连续核对，点击画面右上角「收起 / 展开」按钮即可实时体验。',
        blocks: [
          {
            type: 'interactive-toggle',
            hint: '点击画面右上角蓝色「收起 / 展开」按钮，或使用上方标签切换状态',
            states: [
              {
                id: 'expanded',
                label: '展开筛选',
                badge: '12 项条件 · 首屏可见 7 行',
                mediaId: 'inventory-expanded',
                hotspot: {
                  left: 93.4,
                  top: 9.4,
                  width: 5.6,
                  height: 3.6,
                  target: 'collapsed',
                  tip: '点此收起筛选',
                  tipAlign: 'left'
                }
              },
              {
                id: 'collapsed',
                label: '收起筛选',
                badge: '折叠筛选区 · 首屏可见 13 行',
                mediaId: 'inventory-collapsed',
                hotspot: {
                  left: 93.4,
                  top: 9.4,
                  width: 5.6,
                  height: 3.6,
                  target: 'expanded',
                  tip: '点此展开筛选',
                  tipAlign: 'left'
                }
              }
            ]
          },
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '高频检索提效',
                title: '暖橙描边突出「串号极速查」',
                text: '在 12 项常规检索条件中用暖橙描边强化最高频的 IMEI / 串号极速查入口，减少视线搜寻。'
              },
              {
                tag: '大屏核对体验',
                title: '固定汇总指标带 + 视口行数翻倍',
                text: '筛选与表格间独立固定 4 项在库汇总指标；一键收起筛选后，首屏可多展示近一倍明细行。'
              }
            ]
          }
        ]
      },
      {
        id: 'rollout-guide',
        number: '05',
        title: '平滑过渡：降低老客户切换阻力',
        description: '面对已形成操作习惯的老客户，用「焕新弹窗 + 可随时返回旧版」两步兜底灰度上线，点击画面蓝色按钮体验流程。',
        blocks: [
          {
            type: 'interactive-toggle',
            hint: '点击弹窗「立即体验」进入下一步，再点击「我知道了」可重播演示',
            states: [
              {
                id: 'modal',
                label: '① 焕新公告弹窗',
                badge: '首次进入轻量告知变化',
                mediaId: 'upgrade-modal',
                hotspot: {
                  left: 36.0,
                  top: 61.8,
                  width: 27.7,
                  height: 7.1,
                  target: 'guide',
                  tip: '点击「立即体验」'
                }
              },
              {
                id: 'guide',
                label: '② 返回旧版引导',
                badge: '支持随时切回旧版，消除焦虑',
                mediaId: 'upgrade-guide',
                hotspot: {
                  left: 69.8,
                  top: 16.6,
                  width: 17.6,
                  height: 3.6,
                  target: 'modal',
                  tip: '点击「我知道了」重播',
                  tipAlign: 'left'
                }
              }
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
    subtitle: '为了让设计规范不再“画完就吃灰”，我把后台视觉标准直接打包成 AI 和前端开发都能调用的 UI Skill 工具包。',
    summary: '针对 14 个后台业务模块与 300+ 页面，沉淀统一视觉基线、25 个常用组件与 5 套状态插画，并打包为 AI 可执行的 UI Skill。',
    cardSummary: '把后台设计规范打包成 AI 与研发直接可用的工具包。',
    category: 'DESIGN SYSTEM',
    type: 'DESIGN SYSTEM',
    role: 'UI 设计师（主导全站设计规范制定与 AI UI Skill 打包落地）',
    scope: '视觉基线 · 后台框架 · 常用组件 · 5 套状态插画 · AI 协作规则包',
    status: 'v2.2.0 已落地使用 · 完整案例',
    contentStatus: '项目范围：覆盖万机经营管理平台 14 个业务模块、366 个后台页面（含 244 个待建模块），帮助设计师、前端与 AI 编码工具统一视觉标准。',
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#e6def0', '#f2edf6', '#d6c9e8'],
    ambient: '#a589cc',
    posterTheme: 'orbit',
    imageKind: 'wide',
    heroImage: 'assets/cases/wanji-ui-skill/cover.webp?v=20261216-v59.67',
    heroImageAlt: '万机经营平台设计基线配色与基础规范',
    heroCaption: '设计基线总览：全站品牌色、语义状态色与浅蓝清爽头部氛围规范',
    poster: {
      src: 'assets/cases/wanji-ui-skill/cover.webp?v=20261216-v59.67',
      alt: '万机经营平台设计基线配色与基础规范'
    },
    media: [
      {
        id: 'skill-architecture',
        src: 'assets/cases/wanji-ui-skill/skill-architecture.webp?v=20261216-v59.67',
        alt: '从 Figma 设计基线到 AI UI Skill 与前端自动查错的三步闭环图',
        caption: '三步闭环：先在 Figma 画清楚标准 → 再打包成 AI 能读懂的规则包 → 最后交付给开发一键套用与自动查错'
      },
      {
        id: 'foundation-color-type',
        src: 'assets/cases/wanji-ui-skill/foundation-color-type.webp?v=20261216-v59.67',
        alt: '全站配色体系与六级字号排版规范',
        caption: '配色与字体：收敛为 12 个基础色与 6 级清晰字号，降低高频后台办公的视觉疲劳'
      },
      {
        id: 'foundation-spacing-shell',
        src: 'assets/cases/wanji-ui-skill/foundation-spacing-shell.webp?v=20261216-v59.67',
        alt: '间距圆角体系、后台框架尺寸与三大视觉原则',
        caption: '间距与框架尺寸：统一 4px 倍数间距、6/8px 圆角和固定顶栏/侧栏尺寸，确立“白底为主、蓝色做动作”原则'
      },
      {
        id: 'shell-overview',
        src: 'assets/cases/wanji-ui-skill/shell-overview.webp?v=20261216-v59.67',
        alt: '万机经营平台标准页面范本（经营概览）',
        caption: '标准后台页面范本：统一 14 个模块顶栏与侧栏布局，去掉多余页面大标题，把首屏空间留给核心数据与图表'
      },
      {
        id: 'components-inputs-nav',
        src: 'assets/cases/wanji-ui-skill/components-inputs-nav.webp?v=20261216-v59.67',
        alt: '按钮、输入框、表单控件与导航核心组件规范',
        caption: '高频输入与导航组件：统一按钮、表单、标签页、面包屑与分页的默认样式，避免团队各自手画'
      },
      {
        id: 'components-data-table',
        src: 'assets/cases/wanji-ui-skill/components-data-table.webp?v=20261216-v59.67',
        alt: '数据卡片、标签与高频表格核心组件规范',
        caption: '数据与表格组件：统一浅灰表头、清晰纵向分隔线与紧凑信息密度，适合多字段后台高效核对'
      },
      {
        id: 'status-illustrations',
        src: 'assets/cases/wanji-ui-skill/status-illustrations.webp?v=20261216-v59.67',
        alt: '全平台 5 套统一蓝白 3D 状态页插画',
        caption: '5 套统一状态插画：覆盖暂无数据、搜索无结果、功能建设中、无访问权限与加载异常，统一收口全站空态体验'
      }
    ],
    sections: [
      {
        id: 'background',
        number: '01',
        title: '为什么要把设计规范做成 AI Skill？',
        description: '以前“画完 Figma 规范文档发给开发”，落地时照样经常走样——换个思路，把规范变成 AI 和研发都能直接执行的工具包。',
        blocks: [
          {
            type: 'text',
            paragraphs: [
              '万机经营平台覆盖 14 个业务模块、300 多个后台页面。以前每次新需求上线，开发或 AI 工具写出来的页面经常出现颜色不统一、圆角大小不一、间距随意的问题，设计师要花大量时间做重复的像素级走查。',
              '因此我没有停留在“画一份静态 Figma 规范”，而是把颜色、排版、布局、组件和常见避坑点全部整理成结构化规则，打包成一套 AI 和前端开发都能直接读取的 UI Skill（已迭代至 v2.2.0），让团队从源头对齐同一套视觉标准。'
            ]
          },
          {
            type: 'summary',
            label: '核心成果',
            text: '一套 Figma 设计基线 + 一套 AI 可执行的 UI Skill 技能包（含前端主题配置、5 套状态插画、常见页面模板与自动查错脚本）。'
          }
        ]
      },
      {
        id: 'foundations',
        number: '02',
        title: '先定清楚“长什么样”：配色、字体与间距',
        description: '后台系统需要长时间盯屏办公，视觉原则是「白底降噪、蓝色做动作、间距有规律」。',
        blocks: [
          {
            type: 'gallery',
            mediaIds: ['foundation-color-type', 'foundation-spacing-shell'],
            caption: '左：12 个基础色与 6 级清晰字号规范；右：4px 倍数间距、6/8px 圆角与后台框架尺寸标准'
          },
          {
            type: 'text',
            paragraphs: [
              '全站内容区保持干净纯白底色，只在顶部保留一抹轻盈淡蓝氛围；品牌蓝克制地只用在主按钮、当前选中项和关键数据上，避免满屏高饱和色造成疲劳。同时把字体、圆角和卡片间距全部收口成固定档位，新人接手也能直接画出一致的页面。'
            ]
          }
        ]
      },
      {
        id: 'platform-shell',
        number: '03',
        title: '定好页面骨架：把空间留给业务数据',
        description: '梳理了全站 366 个真实菜单页面，抽出一套通用的后台框架范本，新页面直接套壳填内容。',
        blocks: [
          {
            type: 'image',
            mediaId: 'shell-overview'
          },
          {
            type: 'text',
            paragraphs: [
              '固定了顶栏、侧边栏和面包屑的高度与留白，并做了一个很实用的效率取舍：取消传统后台顶部占地方的“页面大标题”，直接用侧栏高亮和面包屑告诉用户当前位置，把主要操作按钮放到工具条里——让原本拥挤的数据看板和长表格多出一整行黄金展示空间。'
            ]
          }
        ]
      },
      {
        id: 'components-states',
        number: '04',
        title: '整理常用组件与 5 套统一状态插画',
        description: '高频控件直接复用标准组件，200 多个待建和空态页面也用同一套视觉语言兜底。',
        blocks: [
          {
            type: 'gallery',
            mediaIds: ['components-inputs-nav', 'components-data-table'],
            caption: '左：高频表单输入、筛选与导航组件；右：数据卡片、标签与统一表格规范'
          },
          {
            type: 'image',
            mediaId: 'status-illustrations'
          },
          {
            type: 'text',
            paragraphs: [
              '把后台最常用的 25 类基础组件（按钮、表单、筛选、表格、弹窗等）整理成直接可用的标准实例，全站图标统一采用简洁的线性风格。同时针对线上大量待开发功能和异常场景，配套设计了 5 套风格统一的蓝白状态插画与页面模板，彻底消除杂乱的临时占位页。'
            ]
          }
        ]
      },
      {
        id: 'workflows-ci',
        number: '05',
        title: '不止是设计稿：给研发和 AI 的落地闭环',
        description: '好的设计系统必须能帮团队省时间——出图有模板、开发有主题、验收有自动脚本。',
        blocks: [
          {
            type: 'text',
            paragraphs: [
              '面向设计与 AI 协作：把 8 类常见后台页型（看板、列表、表单、待办等）和 11 条高频易错点写成清晰规则，AI 辅助生成页面时能自动对齐颜色、字号与布局，减少反复返工。',
              '面向前端开发与验收：直接提供可一键引入的配色和图表主题文件，并配套自动检查脚本——开发提交代码前跑一遍，就能自动标出写错的颜色、圆角或字号，把设计师从机械的像素走查里解放出来，把精力放回更重要的业务体验上。'
            ]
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
    role: 'UI / 产品设计（独立主导整体 UI 视觉体系、组件库及部分核心业务设计）',
    scope: '库存管理 · 销售开单 · 出库与售后 · 移动端组件库',
    status: '案例整理中 · 即将公开',
    published: true,
    detailReady: false,
    palette: ['#dcebe6', '#edf3ed', '#cdd8d3'],
    ambient: '#7eb09d',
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
    role: 'UI 设计师（早期参与业务流程梳理与多端从 0 到 1 界面设计）',
    scope: '门店管理后台 · 收银端 · 库存进销存 · 桌台与扫码点单',
    status: '案例整理中 · 即将公开',
    published: true,
    detailReady: false,
    palette: ['#f0dfd2', '#f8eee6', '#e7cdbd'],
    ambient: '#cf9873',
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
    role: 'UI 设计师（独立负责从 0 到 1 全站 UI 与按钮交互动效）',
    scope: '许愿瓶 · 商品分类与详情 · 下单流 · 回收设备信息',
    status: '已上线 · 案例整理中',
    published: true,
    detailReady: false,
    palette: ['#eee0ea', '#f7edf4', '#e4cedf'],
    ambient: '#c58cb4',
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
    role: 'UI / 交互设计（独立负责从 0 到 1 移动端视觉与状态设计）',
    scope: '线索大厅 · 指派与接单 · 上门回收 · 结算与超时提醒',
    status: '已上线 · 案例整理中',
    published: true,
    detailReady: false,
    palette: ['#d8e8ee', '#edf4f4', '#c6dce2'],
    ambient: '#75b2c2',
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
    role: '产品 / 交互原型设计（参与需求流程梳理、原型与 UI 协作）',
    scope: '超管财务流程 · 权限隔离 · 审计核对 · 内部经营管理',
    status: '案例整理中 · 即将公开',
    published: true,
    detailReady: false,
    palette: ['#ece4d9', '#f5f0e9', '#ded2c4'],
    ambient: '#bfa684',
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
    role: '产品 / UI / 交互设计（主导需求方案、可点击原型与验收口径）',
    scope: '智能补货计算规则 · 首页库存预警联动 · 阈值与权限边界',
    status: '案例整理中 · 即将公开',
    published: true,
    detailReady: false,
    palette: ['#e2e9df', '#f0f4ed', '#d0ddca'],
    ambient: '#8fb284',
    posterTheme: 'orbit',
    imageKind: 'wide',
    media: [],
    sections: []
  }
];
