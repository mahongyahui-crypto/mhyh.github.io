// Generated from reviewed project records.
export const CASE_RECORDS = [
  {
    id: 'wanji-erp',
    slug: 'wanji-erp',
    order: 1,
    number: 1,
    featured: true,
    featuredOrder: 2,
    archiveCategory: 'B端系统',
    year: '2026',
    title: '企业级 ERP 视觉升级',
    subtitle: '存量覆盖 2000+ 企业客户的 PC 端核心经营系统，不动业务路径重构视觉与看板。',
    summary: '1 周内独立搭建 UI 设计基线并输出核心页面与典型框架范本，其余存量页面交由研发团队按基线复用落地。',
    cardSummary: '重构工作台、双环数据看板与库存列表体验。',
    background: '面向 2000+ 存量企业客户的 PC 端核心 ERP 界面老化，需在不改动熟悉操作路径的前提下完成视觉升级。',
    archiveRole: 'UI 设计师（1 周搭建基线并输出核心范本）',
    contribution: '重构首页工作台、双环库存看板与可折叠筛选列表，并设计老客户平滑切换引导方案交由研发复用落地。',
    thumbnail: 'assets/cases/wanji-erp/workbench-charts-v2.webp?v=20261229-v68.3',
    thumbnailAlt: '企业级 ERP 库存双环数据看板缩略图',
    previewImage: 'assets/cases/wanji-erp/compare-after.webp?v=20261216-v59.88',
    previewImageAlt: '企业级 ERP 视觉升级后的核心工作台界面',
    category: 'ENTERPRISE ERP',
    type: 'ENTERPRISE ERP',
    role: 'UI 设计师 · 基线搭建与核心范本',
    scope: '工作台 · 数据看板 · 库存列表 · 升级引导',
    status: '已交付研发按基线落地',
    contentStatus: '',
    explicitMedia: true,
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    heroMetrics: [
      { value: '2,000+', label: '原有企业客户', note: '既有存量规模（非改版新增）' },
      { value: '1 周', label: '基线与范本交付', note: '独立输出视觉基线与核心页' },
      { value: '研发复用', label: '统一基线落地', note: '存量页面由研发按基线复用' }
    ],
    palette: ['#dce8f6', '#f0f5fb', '#cbdcf0'],
    ambient: '#7fa4d8',
    posterTheme: 'ribbon',
    imageKind: 'wide',
    heroImage: 'assets/cases/wanji-erp/cover.webp?v=20261216-v59.88',
    heroImageAlt: '企业级 ERP 系统改版后的工作台首页',
    heroCaption: '',
    poster: {
      src: 'assets/cases/wanji-erp/poster-float.webp?v=20261230-v71.6',
      alt: '企业级 ERP 视觉升级工作台与库存数据看板'
    },
    posterMode: 'float',
    media: [
      {
        id: 'compare-home',
        beforeImage: 'assets/cases/wanji-erp/compare-before.webp?v=20261216-v59.88',
        afterImage: 'assets/cases/wanji-erp/compare-after.webp?v=20261216-v59.88',
        caption: ''
      },
      {
        id: 'workbench-zoom-compare',
        src: 'assets/cases/wanji-erp/workbench-zoom-compare.webp?v=20261229-v68.0',
        alt: '首页工作台三处局部新旧对照：顶部导航、快捷操作入口、核心经营指标',
        caption: ''
      },
      {
        id: 'workbench-charts',
        src: 'assets/cases/wanji-erp/workbench-charts-v2.webp?v=20261229-v68.3',
        alt: '库存预警与在库在途双环形数据看板（演示测试数据）',
        caption: ''
      },
      {
        id: 'inventory-expanded',
        src: 'assets/cases/wanji-erp/inventory-expanded.webp?v=20261216-v59.88',
        alt: '库存列表展开多条件筛选状态',
        caption: ''
      },
      {
        id: 'inventory-collapsed',
        src: 'assets/cases/wanji-erp/inventory-collapsed.webp?v=20261216-v59.88',
        alt: '库存列表收起筛选后的大表格浏览状态',
        caption: ''
      },
      {
        id: 'upgrade-modal',
        src: 'assets/cases/wanji-erp/upgrade-modal.webp?v=20261216-v59.88',
        alt: '工作台视觉焕新公告弹窗',
        caption: ''
      },
      {
        id: 'upgrade-guide',
        src: 'assets/cases/wanji-erp/upgrade-guide.webp?v=20261216-v59.88',
        alt: '顶部返回旧版渐进式引导气泡',
        caption: ''
      }
    ],
    sections: [
      {
        id: 'background',
        number: '01',
        title: '改版约束与交付策略',
        description: '不动业务路径，1 周基线驱动研发复用。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / 痛点',
                title: '深蓝压迫 · 信息难扫',
                text: '旧版顶栏饱和度过高、卡片层级扁平，高频数据难以快速扫读。'
              },
              {
                tag: '02 / 边界',
                title: '不动路径 · 专注降噪',
                text: '保留老客户肌肉记忆，严守既有菜单与业务流程不变。'
              },
              {
                tag: '03 / 交付',
                title: '1 周基线 · 研发复用',
                text: '1 周完成 UI 基线与核心范本，其余页面交由研发按基线复用。'
              }
            ]
          }
        ]
      },
      {
        id: 'workbench-compare',
        number: '02',
        title: '首页工作台：新旧视觉对比',
        description: '拖动滑块，对比顶栏与指标层级。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '导航降噪',
                title: '浅色顶栏 + 胶囊激活',
                text: '去深蓝压迫感，独立质检与维修入口。'
              },
              {
                tag: '指标重构',
                title: '15 项入口 + 环比趋势卡',
                text: '统一图标规范，指标升级为数值加趋势。'
              }
            ]
          },
          {
            type: 'compare',
            mediaId: 'compare-home'
          },
          {
            type: 'image',
            mediaId: 'workbench-zoom-compare',
            hideCaption: true
          }
        ]
      },
      {
        id: 'data-viz',
        number: '03',
        title: '库存看板：双环分布与预警',
        description: '双环结构与语义预警（演示测试数据）。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '占比分布',
                title: '在库 / 在途双环图',
                text: '顶部总览成本，双环直出库存结构。'
              },
              {
                tag: '风险前置',
                title: '三类语义预警卡',
                text: '按风险分色提示，点击直达处理。'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'workbench-charts',
            hideCaption: true
          }
        ]
      },
      {
        id: 'inventory-table',
        number: '04',
        title: '库存列表：筛选展开与收起',
        description: '兼顾多条件检索与大屏核对。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '高频检索',
                title: '暖橙突出「串号极速查」',
                text: '12 项条件中强化串号直达入口。'
              },
              {
                tag: '大屏核对',
                title: '固定汇总 + 一键折叠',
                text: '汇总常驻，收起筛选后可视行翻倍。'
              }
            ]
          },
          {
            type: 'metrics',
            items: [
              { value: '7 行', label: '展开筛选 · 首屏可视', note: '12 项检索条件 + 串号极速查' },
              { value: '13 行', label: '收起筛选 · 首屏可视', note: '保留汇总带，首屏行数近翻倍' }
            ]
          },
          {
            type: 'interactive-toggle',
            hint: '点击画面右上角「收起 / 展开」或上方标签切换',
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
          }
        ]
      },
      {
        id: 'rollout-guide',
        number: '05',
        title: '平滑过渡：降低老客户切换阻力',
        description: '焕新弹窗 + 返回旧版引导，平滑灰度上线。',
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
    featured: true,
    featuredOrder: 3,
    archiveCategory: '设计系统',
    year: '2026',
    title: '设计系统与 AI Skill',
    subtitle: '将 Figma 设计规范转化为 AI 与研发可执行的设计体系。',
    summary: '面向 PC Web 中后台，覆盖 14 个业务模块与 366 个菜单路由（107 已建 / 244 占位 / 15 待确认），基于 AntD 4 设计母体与 AntD 5 实现主题封装 V2.2.0 可执行 UI Skill 并培训交付，规范组件使用率约 85%。',
    cardSummary: '14 模块 · V2.2.0 交付 · 规范组件使用率约 85%，落地多个内部中后台。',
    featuredSummary: '将 14 个中后台模块的 Figma 设计规范封装为 V2.2.0 可执行 UI Skill 并培训交付，规范组件使用率约 85%。',
    background: '企业 PC Web 中后台跨 14 个业务模块长期迭代，静态 Figma 规范依赖人工理解执行，AI 生成页面易偏离已有设计体系。',
    archiveRole: '独立制定设计规范、借助 AI 封装 Skill 及研发培训',
    contribution: '独立制定 Figma 设计规范与组件基线，结合线上 14 个模块与 366 个路由实测封装 V2.2.0 可执行 UI Skill，组织研发培训并建立双轨验收与双向迭代闭环，规范组件使用率约 85%。',
    thumbnail: 'assets/cases/wanji-ui-skill/foundation-color-type.webp?v=20261216-v59.67',
    thumbnailAlt: '后台设计系统配色与字号规范缩略图',
    previewImage: 'assets/cases/wanji-ui-skill/shell-overview.webp?v=20261230-v70.8',
    previewImageAlt: '后台设计系统落地后的经营概览主界面',
    category: 'DESIGN SYSTEM · AI SKILL',
    type: 'DESIGN SYSTEM · AI SKILL',
    role: '规范制定 · AI 封装 Skill · 研发培训',
    scope: 'PC Web 中后台 · 组件规范 · 蓝图 · 验收规则',
    status: 'V2.2.0 已落地多个内部系统',
    contentStatus: '',
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    heroMetrics: [
      { value: '14 个', label: '业务模块', note: '覆盖 366 个菜单路由（107 已建 / 244 占位 / 15 待确认）' },
      { value: '约 85%', label: '规范组件使用率', note: '基于实际页面落地情况估算，非生成准确率' },
      { value: 'V2.2.0', label: '实际交付版本', note: '面向 PC Web 中后台，不覆盖移动端' }
    ],
    palette: ['#e6def0', '#f2edf6', '#d6c9e8'],
    ambient: '#a589cc',
    posterTheme: 'orbit',
    imageKind: 'wide',
    heroImage: 'assets/cases/wanji-ui-skill/cover.webp?v=20261216-v59.89',
    heroImageAlt: '企业经营平台设计基线配色与基础规范',
    heroCaption: '',
    explicitMedia: true,
    poster: {
      src: 'assets/cases/wanji-ui-skill/poster-float.webp?v=20261230-v71.6',
      alt: '企业经营平台设计基线配色与真实后台页面总览'
    },
    posterMode: 'float',
    media: [
      {
        id: 'foundation-color-type',
        src: 'assets/cases/wanji-ui-skill/foundation-color-type.webp?v=20261216-v59.67',
        alt: '全站配色体系与六级字阶排版规范',
        caption: ''
      },
      {
        id: 'foundation-spacing-shell',
        src: 'assets/cases/wanji-ui-skill/foundation-spacing-shell.webp?v=20261216-v59.67',
        alt: '间距圆角体系与 64/266/56 标准中后台页面骨架',
        caption: ''
      },
      {
        id: 'components-data-table',
        src: 'assets/cases/wanji-ui-skill/components-data-table.webp?v=20261216-v59.67',
        alt: '基于 AntD 4 母体定制的业务数据卡片与标准表格规范',
        caption: ''
      },
      {
        id: 'components-inputs-nav',
        src: 'assets/cases/wanji-ui-skill/components-inputs-nav.webp?v=20261216-v59.67',
        alt: '面向中后台高频场景的筛选、表单与导航组件规范',
        caption: ''
      },
      {
        id: 'status-illustrations',
        src: 'assets/cases/wanji-ui-skill/status-illustrations.webp?v=20261216-v59.67',
        alt: '全平台 5 套统一状态页插画（空数据 / 无结果 / 建设中 / 无权限 / 异常）',
        caption: ''
      },
      {
        id: 'req-case-chain',
        src: 'assets/cases/wanji-ui-skill/04-requirements-case-chain.webp?v=20261229-v68.5',
        alt: '以需求管理模块为例：从 Figma 规范、Skill 规则、页面规格到脱敏实际业务界面的对应关系',
        caption: ''
      },
      {
        id: 'dual-review-changelog',
        src: 'assets/cases/wanji-ui-skill/05-dual-review-changelog.webp?v=20261229-v68.5',
        alt: '自动化机检与 11 项人工硬检查双轨验收机制及 V1.0 到 V2.2.0 真实演进记录',
        caption: ''
      },
      {
        id: 'shell-overview',
        src: 'assets/cases/wanji-ui-skill/shell-overview.webp?v=20261230-v70.8',
        alt: '内部经营管理平台实际落地界面（经营概览，经营数据已脱敏）',
        caption: '内部经营管理平台实际落地界面（图中经营指标与商家信息已做脱敏处理）'
      }
    ],
    sections: [
      {
        id: 'background',
        number: '01',
        title: '项目背景',
        description: '让规范能够被直接执行，而不仅是供人查阅。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / 痛点',
                title: '多模块样式难统一',
                text: '14 个中后台模块长期迭代，色值与间距易漂移。'
              },
              {
                tag: '02 / 瓶颈',
                title: '静态文档依赖人工',
                text: '传统 Figma 规范停留在查阅层，落地成本高。'
              },
              {
                tag: '03 / 问题',
                title: 'AI 生成易偏离体系',
                text: '缺少结构化约束时，AI 易混入默认色与非标布局。'
              }
            ]
          }
        ]
      },
      {
        id: 'design-system',
        number: '02',
        title: '设计体系',
        description: 'Figma 以 Ant Design 4 官方组件为设计母体，前端通过 Ant Design 5 theme token 对齐视觉实现。',
        blocks: [
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'tokens',
                label: '基础 Token',
                badge: '12 基础色 · 壳层色 · 8 数据色 · 六级字阶',
                mediaId: 'foundation-color-type'
              },
              {
                id: 'shell',
                label: '标准页面骨架',
                badge: 'Header 64 · Sidebar 266/56 · 无页面大标题 (C6)',
                mediaId: 'foundation-spacing-shell'
              },
              {
                id: 'components',
                label: '高频组件',
                badge: '25 核心组件 · 36 类常用组件 · 10 类业务组件规范',
                mediaId: 'components-data-table'
              },
              {
                id: 'status-art',
                label: '异常与空状态',
                badge: '5 套统一状态插画 · 覆盖空态 / 建设中 / 无权限',
                mediaId: 'status-illustrations'
              }
            ]
          }
        ]
      },
      {
        id: 'skill-construction',
        number: '03',
        title: 'Skill 构建',
        description: '不仅包含视觉规范，还封装了 14 模块业务上下文、8 类页面蓝图、组件选用规则与 11 项验收标准。',
        blocks: [
          {
            type: 'flow',
            steps: [
              { step: '01', title: '制定 Figma 规范', text: '基础 Token、壳层与组件母体' },
              { step: '02', title: 'AI 分析已有系统', text: '盘点 14 模块与 366 路由状态' },
              { step: '03', title: '封装可执行规则', text: '结构化规则、蓝图与主题配置' },
              { step: '04', title: '打包交付研发', text: '输出 V2.2.0 规范包并培训' },
              { step: '05', title: '实际使用反馈', text: '业务问题反哺 Skill 与组件库' }
            ]
          },
          {
            type: 'evidence',
            items: [
              {
                title: '真实源文件目录（V2.2.0）',
                tag: 'SKILL ARCHITECTURE',
                code: `wanji-design-baseline/
├── SKILL.md                  # 边界、事实表、硬约束与工作流
├── references/               # IA 路由、8 蓝图、10 业务组件、11 验收
├── assets/                   # examples / templates / illustrations
├── scripts/                  # check_baseline.py / read_figma_dump.py
└── CHANGELOG.md              # V1.0 → V2.2.0 演进记录`
              },
              {
                title: '核心边界与真实口径',
                tag: 'FACTUAL SCOPE',
                code: `• 范围：仅 PC Web 中后台，不覆盖移动端
• 技术：AntD 4 设计母体 + AntD 5 实现主题
• 路由：14 模块 366 路由（107 已建 / 244 占位 / 15 待确认）
• 组件：25 核心 / 36 常用 / 10 类业务组件
• 蓝图：已建按字段出规格，待建按 8 类蓝图起稿`
              }
            ]
          }
        ]
      },
      {
        id: 'rd-application',
        number: '04',
        title: '研发应用',
        description: '以需求管理为例，串联规范、规格与脱敏业务界面。',
        blocks: [
          {
            type: 'image',
            mediaId: 'req-case-chain',
            hideCaption: true
          },
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / 主题复用',
                title: '主题配置直接复用',
                text: '提供 CSS 变量与 AntD 5 theme token。'
              },
              {
                tag: '02 / 标准起稿',
                title: '按标准页型实现',
                text: '对齐规格示例，待建页按 8 类蓝图落地。'
              },
              {
                tag: '03 / 交付培训',
                title: '打包交付与培训',
                text: '面向研发培训调用方式，统一落地口径。'
              }
            ]
          }
        ]
      },
      {
        id: 'review-and-iteration',
        number: '05',
        title: '验收与迭代',
        description: '机检初筛 + 11 项人工硬检查，问题同步反哺 Skill 与组件库。',
        blocks: [
          {
            type: 'image',
            mediaId: 'dual-review-changelog',
            hideCaption: true
          }
        ]
      },
      {
        id: 'outcomes',
        number: '06',
        title: '应用成果',
        description: '已落地经营管理平台、监管平台等多个内部系统。',
        blocks: [
          {
            type: 'image',
            mediaId: 'shell-overview',
            hideCaption: false
          },
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / 组件复用',
                title: '约 85% 规范组件使用率',
                text: '基于落地页面估算，非生成准确率。'
              },
              {
                tag: '02 / 研发落地',
                title: '多系统统一基线',
                text: '已落地经营管理、监管等多个中后台。'
              },
              {
                tag: '03 / 持续维护',
                title: 'Figma 与 Skill 同步',
                text: '依托 V2.2.0 与变更记录持续迭代。'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "wanji-app",
    "slug": "wanji-app",
    "order": 3,
    "number": 3,
    "featured": true,
    "featuredOrder": 5,
    "archiveCategory": "App / 小程序",
    "year": "2026",
    "title": "连锁门店管理 App",
    "subtitle": "让总部管理标准落地到每一位门店员工。",
    "summary": "独立负责排班、考勤、门店 SOP（移动端）与员工待办四大模块的产品方案与交互设计，配合完成 PC 总部端 SOP，并从 0 到 1 搭建 App 整体 UI 与设计系统。",
    "cardSummary": "独立主导排班、考勤、门店 SOP 与员工待办产品方案，并 0→1 搭建 App 设计系统。",
    "featuredSummary": "独立主导排班、考勤、门店 SOP 与员工待办四大核心模块的产品交互方案，并从 0 到 1 搭建 App 整体 UI 与组件库。",
    "background": "面向连锁二手数码门店的日常运营管理，围绕总部管理标准下发与门店员工执行落地，整合排班、考勤、SOP、待办及配套经营模块。",
    "archiveRole": "独立负责 4 大核心模块产品交互 · 0→1 搭建 App 设计系统",
    "contribution": "独立完成排班、考勤、门店 SOP 与员工待办四大模块的产品方案与交互设计，配合同事完成 PC 总部端 SOP，并从 0 到 1 搭建 App 设计系统与其余业务界面 UI。",
    "thumbnail": "assets/cases/wanji-app/sop-cross-device.webp?v=20261216-v59.91",
    "thumbnailAlt": "连锁门店管理 App 双端 SOP 协作界面缩略图",
    "previewImage": "assets/cases/wanji-app/analytics-showcase.webp?v=20261216-v59.91",
    "previewImageAlt": "连锁门店管理 App 经营分析与客流视图",
    "category": "MOBILE PRODUCT",
    "type": "MOBILE PRODUCT",
    "role": "核心模块产品交互 · App UI 与设计系统",
    "scope": "排班考勤 · 门店/总部 SOP · 待办 · 设计系统",
    "status": "已上线 · 覆盖 7 家连锁门店",
    "contentStatus": "",
    "published": true,
    "detailReady": true,
    "publicPermission": "已公开",
    "palette": [
      "#dcebe6",
      "#edf3ed",
      "#cdd8d3"
    ],
    "ambient": "#7eb09d",
    "posterTheme": "ribbon",
    "imageKind": "wide",
    "heroImage": "assets/cases/wanji-app/cover.webp?v=20261216-v59.91",
    "heroImageAlt": "连锁门店管理 App 核心界面：门店运营 SOP、工作台首页与门店业绩看板",
    "heroCaption": "",
    "heroMetrics": [
      {
        "value": "7 家",
        "label": "覆盖门店",
        "note": "连锁门店实际投入日常使用"
      },
      {
        "value": "4 大",
        "label": "独立负责模块",
        "note": "排班 · 考勤 · 门店 SOP · 员工待办"
      },
      {
        "value": "已上线",
        "label": "完整交付落地",
        "note": "完成产品/研发评审并正式上线"
      }
    ],
    "explicitMedia": true,
    "poster": {
      "src": "assets/cases/wanji-app/poster-float.webp?v=20261225-v60.34",
      "alt": "连锁门店管理 App 核心界面三联展示"
    },
    "posterMode": "float",
    "media": [
      {
        "id": "hq-store-arch",
        "src": "assets/cases/wanji-app/01-hq-store-arch.webp?v=20261229-v68.4",
        "alt": "总部制定管理标准到门店员工移动执行的四层协同业务架构图：覆盖排班、考勤、SOP 与待办",
        "caption": ""
      },
      {
        "id": "sop-flow",
        "src": "assets/cases/wanji-app/sop-flow.webp?v=20261216-v59.91",
        "alt": "门店运营 SOP 任务总览、分步清单与总部示例图拍照核验",
        "caption": ""
      },
      {
        "id": "sop-cross-device",
        "src": "assets/cases/wanji-app/sop-cross-device.webp?v=20261216-v59.91",
        "alt": "PC 总部端配置 SOP 规则与门店 App 执行提交的跨端协同视图",
        "caption": ""
      },
      {
        "id": "scheduling-flow",
        "src": "assets/cases/wanji-app/scheduling-flow.webp?v=20261216-v59.91",
        "alt": "门店排班日历视图、班次规则配置与店员排班调整流程",
        "caption": ""
      },
      {
        "id": "attendance-flow",
        "src": "assets/cases/wanji-app/attendance-flow.webp?v=20261216-v59.91",
        "alt": "考勤打卡多状态流转与管理者全店今日记录权限视图",
        "caption": ""
      },
      {
        "id": "home-todo-role",
        "src": "assets/cases/wanji-app/home-todo-role.webp?v=20261216-v59.91",
        "alt": "员工待办任务列表、执行频次筛选与店长角色权限管理视图",
        "caption": ""
      },
      {
        "id": "traffic-flow",
        "src": "assets/cases/wanji-app/traffic-flow.webp?v=20261216-v59.91",
        "alt": "客流接待记录、客流登记关联单据回填与状态视图（UI 交付）",
        "caption": ""
      },
      {
        "id": "inventory-flow",
        "src": "assets/cases/wanji-app/inventory-flow.webp?v=20261216-v59.91",
        "alt": "二手与新机库存列表、底栏筛选与超期库龄预警（UI 交付）",
        "caption": ""
      },
      {
        "id": "pos-sale",
        "src": "assets/cases/wanji-app/pos-sale.webp?v=20261216-v59.91",
        "alt": "机器与配件组合出库、结算方式确认与出库回执（UI 交付）",
        "caption": ""
      },
      {
        "id": "analytics-showcase",
        "src": "assets/cases/wanji-app/analytics-showcase.webp?v=20261216-v59.91",
        "alt": "门店业绩目标达成看板、经营总览与店员业绩排行（UI 交付）",
        "caption": ""
      },
      {
        "id": "ds-components",
        "src": "assets/cases/wanji-app/ds-components.webp?v=20261221-v60.0",
        "alt": "App 基础规范与通用业务组件库总览",
        "caption": ""
      },
      {
        "id": "ds-data-cards",
        "src": "assets/cases/wanji-app/ds-data-cards.webp?v=20261221-v60.0",
        "alt": "门店业务数据卡片与状态标签组件规范",
        "caption": ""
      },
      {
        "id": "empty-states",
        "src": "assets/cases/wanji-app/empty-states.webp?v=20261216-v59.91",
        "alt": "覆盖排班、考勤、库存、客流与消息的 16 套统一业务空状态组件",
        "caption": ""
      }
    ],
    "sections": [
      {
        "id": "hq-store-architecture",
        "number": "01",
        "title": "业务架构",
        "description": "围绕连锁门店员工管理主线，打通总部制定标准到门店执行追溯的闭环。",
        "blocks": [
          {
            "type": "image",
            "mediaId": "hq-store-arch",
            "hideCaption": true
          },
          {
            "type": "cards",
            "columns": 3,
            "items": [
              {
                "tag": "独立负责 · 产品与交互",
                "title": "4 大员工管理模块",
                "text": "排班、考勤、门店 SOP、员工待办。"
              },
              {
                "tag": "跨端协作",
                "title": "配合 PC 总部端 SOP",
                "text": "对齐总部规则配置与门店执行凭证。"
              },
              {
                "tag": "0→1 UI 与设计系统",
                "title": "组件库与配套界面",
                "text": "全 App 设计系统及客流/库存/销售 UI。"
              }
            ]
          }
        ]
      },
      {
        "id": "store-sop",
        "number": "02",
        "title": "门店 SOP",
        "description": "总部配置执行标准，门店员工按步骤核对并提交现场凭证。",
        "blocks": [
          {
            "type": "interactive-toggle",
            "states": [
              {
                "id": "sop-mobile",
                "label": "门店执行与凭证核验",
                "badge": "独立负责 · 分步清单 · 总部示例图对照 · 拍照提交",
                "mediaId": "sop-flow"
              },
              {
                "id": "sop-hq-store",
                "label": "总部与门店双端协同",
                "badge": "跨端协作 · PC 总部配置规则 · 门店按人执行追溯",
                "mediaId": "sop-cross-device"
              }
            ]
          }
        ]
      },
      {
        "id": "scheduling-attendance",
        "number": "03",
        "title": "排班与考勤",
        "description": "打通门店排班规则、多状态打卡流转与按角色查看权限。",
        "blocks": [
          {
            "type": "interactive-toggle",
            "states": [
              {
                "id": "scheduling",
                "label": "门店排班",
                "badge": "独立负责 · 班次配置 · 门店排班日历 · 调班记录",
                "mediaId": "scheduling-flow"
              },
              {
                "id": "attendance",
                "label": "考勤打卡与权限",
                "badge": "独立负责 · 上下班状态流转 · 员工个人/店长全店视角",
                "mediaId": "attendance-flow"
              }
            ]
          }
        ]
      },
      {
        "id": "staff-todo",
        "number": "04",
        "title": "员工待办",
        "description": "按任务类型、优先级与执行频次归类待办，从首页直达执行反馈。",
        "blocks": [
          {
            "type": "image",
            "mediaId": "home-todo-role",
            "hideCaption": true
          }
        ]
      },
      {
        "id": "other-business-ui",
        "number": "05",
        "title": "其他业务界面",
        "description": "配套业务模块 UI 交付，延续统一移动工作台规范，不偏离员工管理主线。",
        "blocks": [
          {
            "type": "interactive-toggle",
            "states": [
              {
                "id": "traffic",
                "label": "客流接待",
                "badge": "UI 交付 · 到店接待记录与单据回填",
                "mediaId": "traffic-flow"
              },
              {
                "id": "inv",
                "label": "库存管理",
                "badge": "UI 交付 · 二手/新机列表与库龄预警",
                "mediaId": "inventory-flow"
              },
              {
                "id": "pos",
                "label": "销售开单",
                "badge": "UI 交付 · 机器与配件组合出库结算",
                "mediaId": "pos-sale"
              },
              {
                "id": "perf",
                "label": "经营看板",
                "badge": "UI 交付 · 门店业绩目标与店员排行",
                "mediaId": "analytics-showcase"
              }
            ]
          }
        ]
      },
      {
        "id": "design-system",
        "number": "06",
        "title": "设计系统",
        "description": "从 0 到 1 搭建移动端基础规范、业务组件与 16 套空状态，支撑多模块并行开发。",
        "blocks": [
          {
            "type": "interactive-toggle",
            "states": [
              {
                "id": "ds-base",
                "label": "基础与业务组件",
                "badge": "颜色字体 · 导航栏 · 表单筛选 · 弹窗操作",
                "mediaId": "ds-components"
              },
              {
                "id": "ds-cards",
                "label": "数据卡片规范",
                "badge": "门店任务卡片 · 状态标签 · 指标容器",
                "mediaId": "ds-data-cards"
              },
              {
                "id": "ds-empty",
                "label": "16 套业务空态",
                "badge": "覆盖排班、考勤、库存、客流与消息空状态",
                "mediaId": "empty-states"
              }
            ]
          }
        ]
      },
      {
        "id": "wanji-app-outcome",
        "number": "07",
        "title": "项目成果",
        "description": "完成产品评审、研发评审并正式上线，实际覆盖 7 家连锁门店日常使用。",
        "blocks": [
          {
            "type": "cards",
            "columns": 3,
            "items": [
              {
                "tag": "独立负责",
                "title": "4 大模块上线",
                "text": "排班、考勤、门店 SOP 与待办完整落地。"
              },
              {
                "tag": "跨端协同",
                "title": "总部与门店闭环",
                "text": "配合完成 PC 总部端 SOP 与执行追溯。"
              },
              {
                "tag": "落地范围",
                "title": "覆盖 7 家门店",
                "text": "已投入 7 家连锁门店日常运营使用。"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'chaozhanggui-saas',
    slug: 'chaozhanggui-saas',
    order: 4,
    number: 4,
    featured: false,
    featuredOrder: null,
    archiveCategory: 'B端系统',
    year: '2022–2026',
    title: '餐饮 SaaS 管理系统',
    subtitle: '从 0 到 1 搭建餐饮商家的后台经营管理体系。',
    summary: '陕西超掌柜 PC 端餐饮后台。前期无专职产品经理，与老板共同梳理业务并实地观察门店，通过 UI 流程稿表达方案推动研发上线；后期带队完成多模块迭代与改版复盘。',
    cardSummary: '20+ 商家 · 20–25 门店 · 覆盖工作台、数据中心、商品 BOM 与进销存。',
    background: '公司前期无专职产品经理，面向真实餐饮商家日常经营，与老板共同梳理需求、实地观察门店后，通过 UI 流程稿直接表达产品方案并协同研发落地。',
    archiveRole: '与老板共梳需求 · 主导 0→1 核心模块交互与 UI · 后期带队审核交付',
    contribution: '前期与老板共梳需求并实地观察门店，主导 PC 端工作台、数据中心、商品与耗材 BOM、进销存等核心模块的交互与 UI 方案；后期作为 UI 设计主管带领两名设计师推进设计审核与研发落地。',
    thumbnail: 'assets/cases/chaozhanggui-saas/wb-exec-v2.webp?v=20261230-v70.7',
    thumbnailAlt: '餐饮 SaaS 管理系统经营视角工作台缩略图',
    previewImage: 'assets/cases/chaozhanggui-saas/data-after-v2.webp?v=20261230-v70.7',
    previewImageAlt: '餐饮 SaaS 管理系统数据中心重构后界面',
    category: 'RESTAURANT SAAS',
    type: 'RESTAURANT SAAS',
    role: '需求共梳 · 0→1 交互 UI · 带队交付',
    scope: '一个多月 · 工作台 · 数据中心 · 商品与进销存',
    status: '核心模块已上线 · 工作台/数据含复盘方案',
    published: true,
    detailReady: true,
    explicitMedia: true,
    heroMetrics: [
      { value: '20+', label: '合作商家', note: '当时整体产品运营规模，非 PC 改版新增成果' },
      { value: '20–25', label: '服务门店', note: '覆盖堂食、茶饮等多类餐饮门店日常经营' },
      { value: '约 120 单', label: '日均订单', note: '历史整体产品运营规模参考' }
    ],
    palette: ['#e8f0fc', '#f4f7fc', '#d7e5fb'],
    ambient: '#6c9ffc',
    posterTheme: 'orbit',
    imageKind: 'wide',
    heroImage: 'assets/cases/chaozhanggui-saas/hero-collage.webp',
    heroImageAlt: '餐饮 SaaS 管理系统多模块总览：数据中心、进销存管理与商品列表',
    poster: {
      src: 'assets/cases/chaozhanggui-saas/hero-collage.webp',
      alt: '餐饮 SaaS 管理系统多模块总览'
    },
    media: [
      {
        id: 'hero-collage',
        src: 'assets/cases/chaozhanggui-saas/hero-collage.webp',
        alt: '餐饮 SaaS 管理系统多模块总览：数据中心、进销存与商品管理'
      },
      {
        id: 'wb-exec',
        src: 'assets/cases/chaozhanggui-saas/wb-exec-v2.webp?v=20261230-v70.7',
        alt: '工作台（后续复盘方案 · 未上线）：经营决策视角，含示例演示数据'
      },
      {
        id: 'wb-store',
        src: 'assets/cases/chaozhanggui-saas/wb-store-v2.webp?v=20261230-v70.7',
        alt: '工作台（后续复盘方案 · 未上线）：门店执行视角，含示例演示数据'
      },
      {
        id: 'wb-detail-timeline',
        src: 'assets/cases/chaozhanggui-saas/wb-detail-timeline.webp',
        alt: '工作台局部（复盘方案 · 未上线）：今日预约时间轴',
        caption: '后续复盘方案（未上线） · 今日预约时间轴（示例数据）'
      },
      {
        id: 'wb-detail-alert',
        src: 'assets/cases/chaozhanggui-saas/wb-detail-alert-v2.webp?v=20261230-v70.7',
        alt: '工作台局部（复盘方案 · 未上线）：三级库存预警卡片',
        caption: '后续复盘方案（未上线） · 三级库存预警与剩余比例（示例数据）'
      },
      {
        id: 'data-compare',
        beforeImage: 'assets/cases/chaozhanggui-saas/data-before.webp',
        afterImage: 'assets/cases/chaozhanggui-saas/data-after-v2.webp?v=20261230-v70.7',
        beforeLabel: '历史上线设计',
        afterLabel: '后续复盘方案（未上线）',
        alt: '数据中心历史上线设计与后续复盘方案对比'
      },
      {
        id: 'bom-relation',
        src: 'assets/cases/chaozhanggui-saas/04-bom-relation.webp?v=20261229-v68.6',
        alt: '商品多规格、耗材 BOM、销售扣减与双单位换算业务关联图'
      },
      {
        id: 'prod-list',
        src: 'assets/cases/chaozhanggui-saas/prod-list.webp',
        alt: '商品列表管理（历史上线设计）：多规格售卖状态体系与原位编辑'
      },
      {
        id: 'prod-form',
        src: 'assets/cases/chaozhanggui-saas/prod-form.webp',
        alt: '商品新建（历史上线设计）：4 步分步引导表单与多规格及耗材绑定'
      },
      {
        id: 'inv-overview',
        src: 'assets/cases/chaozhanggui-saas/inv-overview-v2.webp?v=20261229-v68.6',
        alt: '进销存管理总览（历史上线设计 · 示例数据）：库存指标、快捷操作与风险分级预警'
      },
      {
        id: 'inv-list',
        src: 'assets/cases/chaozhanggui-saas/inv-list-v2.webp?v=20261229-v68.6',
        alt: '耗材库存列表（历史上线设计 · 示例数据）：组合筛选与渐进行展开关联商品 7 日消耗'
      },
      {
        id: 'inv-detail',
        src: 'assets/cases/chaozhanggui-saas/inv-detail-v2.webp?v=20261229-v68.6',
        alt: '耗材详情抽屉（历史上线设计 · 示例数据）：库存概况、原位入出库报损与消耗记录',
        caption: '历史上线设计 · 耗材详情抽屉与原位操作（示例数据）'
      },
      {
        id: 'inv-in',
        src: 'assets/cases/chaozhanggui-saas/inv-in.webp',
        alt: '耗材入库抽屉（历史上线设计）：采购/退货/其他入库动态字段与双单位自动换算',
        caption: '历史上线设计 · 动态入库抽屉与双单位自动换算'
      }
    ],
    sections: [
      {
        id: 'business-background',
        number: '01',
        title: '业务背景',
        description: 'PC 端独立投入一个多月；前期无专职 PM，门店观察后以 UI 流程稿推动 0→1 上线。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '与老板协作',
                title: '需求共梳与门店观察',
                text: '共梳经营链路，实地观察门店日常操作。'
              },
              {
                tag: '本人主导',
                title: 'UI 流程稿定义方案',
                text: '一个多月独立搭建 PC 后台核心模块交互与 UI。'
              },
              {
                tag: '团队协作',
                title: '基线制定与带队交付',
                text: '后期带两名设计师完成子页执行与走查。'
              }
            ]
          }
        ]
      },
      {
        id: 'workbench-dual-view',
        number: '02',
        title: '经营工作台',
        description: '后续复盘方案（未上线） · 按老板决策与店长执行拆分双视角，界面数值均为示例演示数据。',
        blocks: [
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'exec-view',
                label: '经营决策视角',
                badge: '后续复盘方案（未上线） · 预约时间轴 · 分级预警',
                mediaId: 'wb-exec'
              },
              {
                id: 'store-view',
                label: '门店执行视角',
                badge: '后续复盘方案（未上线） · 高频入口 · 销售排行',
                mediaId: 'wb-store'
              }
            ]
          },
          {
            type: 'gallery',
            mediaIds: ['wb-detail-timeline', 'wb-detail-alert']
          }
        ]
      },
      {
        id: 'data-center-compare',
        number: '03',
        title: '数据中心',
        description: '左为历史上线设计，右为后续复盘方案（未上线）；收敛高饱和色块，重组总计—趋势—明细层级（示例数据）。',
        blocks: [
          {
            type: 'compare',
            mediaId: 'data-compare'
          }
        ]
      },
      {
        id: 'product-and-bom',
        number: '04',
        title: '商品与耗材',
        description: '历史上线设计 · 打通商品多规格、耗材 BOM 绑定与销售扣减，支持列表原位改价与 4 步建品。',
        blocks: [
          {
            type: 'image',
            mediaId: 'bom-relation',
            hideCaption: true
          },
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'prod-list',
                label: '多规格列表与原位编辑',
                badge: '历史上线设计 · 售卖/下架/售罄状态 · 原位改价调库存',
                mediaId: 'prod-list'
              },
              {
                id: 'prod-form',
                label: '4 步分步建品与 BOM 绑定',
                badge: '历史上线设计 · 分步录入 · 规格模板复用',
                mediaId: 'prod-form'
              }
            ]
          }
        ]
      },
      {
        id: 'inventory-lifecycle',
        number: '05',
        title: '进销存管理',
        description: '历史上线设计 · 覆盖库存预警、耗材关联消耗、原位入出库与双单位换算（界面数值为示例演示数据）。',
        blocks: [
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'inv-overview',
                label: '进销存总览与预警',
                badge: '历史上线设计 · 库存指标 · 快捷操作 · 风险预警',
                mediaId: 'inv-overview'
              },
              {
                id: 'inv-list',
                label: '耗材列表与关联消耗',
                badge: '历史上线设计 · 组合筛选 · 展开关联商品 7 日消耗',
                mediaId: 'inv-list'
              }
            ]
          },
          {
            type: 'gallery',
            mediaIds: ['inv-detail', 'inv-in']
          }
        ]
      },
      {
        id: 'delivery-and-review',
        number: '06',
        title: '项目交付与复盘',
        description: '区分历史上线与复盘改版，与双端小程序保持独立协同。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '历史上线',
                title: '核心经营后台上线',
                text: '服务 20+ 商家、20–25 家门店日常运营。'
              },
              {
                tag: '复盘优化',
                title: '工作台与数据重构',
                text: '数据对比与工作台升级含后续复盘沉淀。'
              },
              {
                tag: '独立协同',
                title: '配合银收客小程序',
                text: 'PC 管规则与进销存，小程序管一线执行。'
              }
            ]
          },
          {
            type: 'related',
            slug: 'yinshouke-miniprogram',
            label: '关联项目：银收客 · 餐饮双端小程序'
          }
        ]
      }
    ]
  },
  {
    id: 'yinshouke-miniprogram',
    slug: 'yinshouke-miniprogram',
    order: 4.5,
    number: 11,
    featured: false,
    featuredOrder: null,
    archiveCategory: 'App / 小程序',
    year: '2022–2026',
    title: '银收客 · 餐饮双端小程序',
    subtitle: '连接商家门店经营与消费者点餐体验。',
    summary: '与老板共同梳理业务需求与产品方案，制定 UI 设计基线并带领两名设计师完成商家端与消费者端双端小程序设计、审核与上线跟进。',
    cardSummary: '连接商家门店经营与消费者点餐体验 · 商品 BOM · 营销与进销存。',
    background: '超掌柜餐饮 SaaS 移动端双端产品，与 PC ERP 后台协同，承接门店经营执行与消费者扫码点餐体验。',
    archiveRole: 'UI 设计主管（需求共梳 · UI 基线 · 带两名设计师审核交付）',
    contribution: '与老板共同梳理业务需求及产品方案；制定 UI 设计基线，带领两名设计师完成设计与审核；参与研发沟通、上线验收及问题跟进。',
    thumbnail: 'assets/cases/yinshouke-miniprogram/thumbnail.webp?v=20261229-v69.3',
    thumbnailAlt: '银收客餐饮双端小程序真实上线界面：商家工作台、桌台管理与消费者扫码点餐',
    previewImage: 'assets/cases/yinshouke-miniprogram/02-store-trade.webp?v=20261229-v69.3',
    previewImageAlt: '银收客门店交易双端协同路径：商家端经营与消费者端扫码点餐',
    category: 'DUAL MINI PROGRAM',
    type: 'DUAL MINI PROGRAM',
    role: 'UI 设计主管 · 需求共梳与带队交付',
    scope: '商家端 · 消费者端 · 商品 BOM · 进销存',
    status: '历史已上线（含 1 章未上线复盘）',
    published: true,
    detailReady: true,
    explicitMedia: true,
    heroMetrics: [
      { value: '20+', label: '合作商家', note: '当时整体产品运营规模参考' },
      { value: '20–25', label: '服务门店', note: '覆盖商家门店经营与扫码点餐场景' },
      { value: '约 120 单', label: '日均订单', note: '历史整体产品运营规模参考' }
    ],
    palette: ['#eef2fb', '#f6f8fc', '#e2e9f8'],
    ambient: '#5c8df6',
    posterTheme: 'orbit',
    imageKind: 'wide',
    heroImage: 'assets/cases/yinshouke-miniprogram/hero-cover.webp?v=20261229-v69.3',
    heroImageAlt: '银收客餐饮双端小程序真实上线界面：商家工作台、桌台管理与消费者扫码点餐',
    poster: {
      src: 'assets/cases/yinshouke-miniprogram/hero-cover.webp?v=20261229-v69.3',
      alt: '银收客餐饮双端小程序总览'
    },
    media: [
      {
        id: 'hero-cover',
        src: 'assets/cases/yinshouke-miniprogram/hero-cover.webp?v=20261229-v69.3',
        alt: '银收客餐饮双端小程序真实历史上线界面：商家工作台、桌台管理与消费者扫码点餐',
        caption: ''
      },
      {
        id: '01-synergy',
        src: 'assets/cases/yinshouke-miniprogram/01-synergy.webp?v=20261229-v69.3',
        alt: 'PC ERP 业务背景与商家小程序、消费者小程序双端协同关系',
        caption: ''
      },
      {
        id: '02-store-trade',
        src: 'assets/cases/yinshouke-miniprogram/02-store-trade.webp?v=20261229-v69.3',
        alt: '门店交易双端路径：商家端工作台、桌台管理、代客下单、拍照数签与消费者端扫码点餐、加菜、结算',
        caption: ''
      },
      {
        id: '03-bom-focus',
        src: 'assets/cases/yinshouke-miniprogram/03-bom-focus.webp?v=20261229-v69.3',
        alt: '商品与耗材 BOM 关系图、商品管理与编辑界面及关键配置区域局部放大',
        caption: ''
      },
      {
        id: '04-marketing-paired',
        src: 'assets/cases/yinshouke-miniprogram/04-marketing-paired.webp?v=20261229-v69.3',
        alt: '按新客转化、会员复购、用户推广三类经营目标组织的商家配置与消费者体验对照',
        caption: ''
      },
      {
        id: '05-inventory-grid',
        src: 'assets/cases/yinshouke-miniprogram/05-inventory-grid.webp?v=20261229-v69.3',
        alt: '门店日常库存四类独立操作（入库、出库、盘点、报损）与库存变动记录',
        caption: ''
      },
      {
        id: '06-workbench-sidebyside',
        src: 'assets/cases/yinshouke-miniprogram/06-workbench-sidebyside.webp?v=20261229-v69.3',
        alt: '商家工作台完整双屏并排对比：历史设计（已上线原稿）与现阶段设计复盘（未上线）',
        caption: ''
      },
      {
        id: 'workbench-compare',
        beforeImage: 'assets/cases/yinshouke-miniprogram/compare-before.webp?v=20261229-v69.3',
        afterImage: 'assets/cases/yinshouke-miniprogram/compare-after.webp?v=20261229-v69.3',
        beforeLabel: '历史设计 · 已上线原稿',
        afterLabel: '现阶段设计复盘 · 未上线',
        alt: '商家工作台历史原稿与现阶段复盘设计交互对比'
      }
    ],
    sections: [
      {
        id: 'dual-architecture',
        number: '01',
        title: '双端业务协同',
        description: 'PC ERP 负责后台管理与规则配置，双端小程序承接一线执行与顾客点餐。',
        blocks: [
          {
            type: 'image',
            mediaId: '01-synergy'
          }
        ]
      },
      {
        id: 'store-dining-scenes',
        number: '02',
        title: '门店交易体验',
        description: '按真实门店业务路径组织商家端执行与消费者端点餐协同。',
        blocks: [
          {
            type: 'image',
            mediaId: '02-store-trade'
          }
        ]
      },
      {
        id: 'product-bom-model',
        number: '03',
        title: '商品与耗材管理',
        description: '多规格商品与商品级/规格级耗材 BOM 绑定，联动耗材库存与商品可售状态。',
        blocks: [
          {
            type: 'flow',
            steps: [
              { step: '01', title: '商品模型', text: '单规格 / 多规格 / 称重 / 套餐' },
              { step: '02', title: '商品级 / 规格级', text: '按商品或按规格分别配置' },
              { step: '03', title: '耗材 BOM 绑定', text: '关联对应耗材与消耗配比' },
              { step: '04', title: '库存与可售状态', text: '联动耗材库存与售罄/下架' }
            ]
          },
          {
            type: 'image',
            mediaId: '03-bom-focus'
          }
        ]
      },
      {
        id: 'marketing-membership',
        number: '04',
        title: '营销与会员经营',
        description: '按新客转化、会员复购与用户推广分组，呈现商家配置与消费者体验对应关系。',
        blocks: [
          {
            type: 'image',
            mediaId: '04-marketing-paired'
          }
        ]
      },
      {
        id: 'mobile-inventory',
        number: '05',
        title: '移动进销存',
        description: '覆盖门店日常库存操作与库存变动记录。',
        blocks: [
          {
            type: 'image',
            mediaId: '05-inventory-grid'
          }
        ]
      },
      {
        id: 'delivery-and-redesign',
        number: '06',
        title: '商家工作台设计复盘',
        description: '历史上线原稿与现阶段复盘方案（未上线）完整双屏对照。',
        blocks: [
          {
            type: 'image',
            mediaId: '06-workbench-sidebyside'
          },
          {
            type: 'related',
            slug: 'chaozhanggui-saas',
            label: '关联项目：餐饮 SaaS 管理系统（PC ERP）'
          }
        ]
      }
    ]
  },
  {
    id: 'wanji-miniprogram',
    slug: 'wanji-miniprogram',
    order: 5,
    number: 5,
    featured: false,
    featuredOrder: null,
    archiveCategory: 'App / 小程序',
    year: '2026',
    title: '万机小程序视觉升级',
    subtitle: '二手数码 B 端经营工具，从库存记录升级为日常经营与同行协作。',
    summary: '约一周独立完成小程序 UI/UX 改版与视觉组件库，12.18 一期上线。',
    cardSummary: '约一周独立重构经营首页、上下游分流与小程序设计体系。',
    featuredSummary: '约一周独立重构经营首页、上下游分流与小程序设计体系，在拓展经营入口的同时保持原有高频操作清晰。',
    background: '原有库存记录小程序向日常经营与同行协作升级，需在不打断商家高频操作的前提下承接新业务。',
    archiveRole: '独立 UI/UX 设计与小程序视觉组件库搭建',
    contribution: '重构首页信息层级与上下游分流路径，沉淀 14 色视觉基线与通用组件，并探索晒晒经营动态模板方向。',
    thumbnail: 'assets/cases/wanji-miniprogram/home-final.webp',
    thumbnailAlt: '万机小程序首页工作台定稿缩略图',
    previewImage: 'assets/cases/wanji-miniprogram/plate-peer-core.webp?v=20261230-v70.5',
    previewImageAlt: '万机小程序同行上下游分流核心界面',
    category: 'MINI PROGRAM REDESIGN',
    type: 'MINI PROGRAM REDESIGN',
    role: '独立 UI/UX 设计 · 视觉体系',
    scope: '首页 · 上下游分流 · 设计体系 · 营销视觉',
    status: '2026.12.18 新版一期上线',
    contentStatus: '',
    explicitMedia: true,
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#f6ebd8', '#fbf6ec', '#eedcb9'],
    ambient: '#cfa972',
    posterTheme: 'ribbon',
    imageKind: 'wide',
    heroImage: 'assets/cases/wanji-miniprogram/plate-hero.webp?v=20261230-v70.6',
    heroImageAlt: '万机小程序核心界面总览（开单 · 首页工作台 · 个人中心）',
    heroCaption: '',
    poster: {
      src: 'assets/cases/wanji-miniprogram/poster-float.webp?v=20261225-v60.34',
      alt: '万机小程序核心界面总览'
    },
    posterMode: 'float',
    media: [
      {
        id: 'home-focus',
        src: 'assets/cases/wanji-miniprogram/plate-home-focus.webp?v=20261223-v60.10',
        alt: '首页工作台定稿（695:7711）及经营概况、上下游分流局部特写',
        caption: ''
      },
      {
        id: 'peer-core',
        src: 'assets/cases/wanji-miniprogram/plate-peer-core.webp?v=20261230-v70.5',
        alt: '有货管理下游同行清单与没货寻找上游货源',
        caption: ''
      },
      {
        id: 'peer-guides',
        src: 'assets/cases/wanji-miniprogram/plate-peer-guides.webp?v=20261223-v60.10',
        alt: '上游邀请同行与下游一键搬家操作引导海报',
        caption: ''
      },
      {
        id: 'franchise-final',
        src: 'assets/cases/wanji-miniprogram/plate-franchise-final.webp?v=20261224-v60.20',
        alt: '加盟落地页最终方向设计：门店实拍首屏、四大赋能实录与留资企微（已脱敏）',
        caption: ''
      },
      {
        id: 'share-posters',
        src: 'assets/cases/wanji-miniprogram/share-posters-3state.webp?v=20261224-v60.20',
        alt: '晒晒经营三态海报方案（设计探索中）：出货掌柜、货架守门员、静音小掌柜',
        caption: ''
      },
      {
        id: 'member-cards',
        src: 'assets/cases/wanji-miniprogram/member-cards.webp?v=20261223-v60.10',
        alt: '流光质感会员卡视觉组件',
        caption: ''
      },
      {
        id: 'member-tags',
        src: 'assets/cases/wanji-miniprogram/member-tags.webp?v=20261223-v60.10',
        alt: '六档会员等级标签',
        caption: ''
      },
      {
        id: 'profile-icons',
        src: 'assets/cases/wanji-miniprogram/profile-icons.webp?v=20261223-v60.10',
        alt: '个人中心业务图标组件',
        caption: ''
      },
      {
        id: 'design-baseline',
        src: 'assets/cases/wanji-miniprogram/design-baseline.webp?v=20261223-v60.10',
        alt: '万机管家小程序完整 Figma 设计基线',
        caption: ''
      }
    ],
    sections: [
      {
        id: 'background',
        number: '01',
        title: '从库存记录到日常经营',
        description: '既有库存工具拓展经营与协同场景；以下为产品既有规模，非本次改版带来的增长。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '产品规模 · 2026.12.22',
                title: '375 万+ 累计用户',
                text: '产品既有历史规模，不代表本次视觉改版带来的用户增长。'
              },
              {
                tag: '改版前快照 · 2026.11.30',
                title: '5.25 万 单日访问人数',
                text: '同日打开 13.82 万次、页面访问 85.22 万次，仅作产品规模背景。'
              }
            ]
          }
        ]
      },
      {
        id: 'home-refactor',
        number: '02',
        title: '首页工作台重构',
        description: '经营数据前置；图标区承载高频业务操作，大卡作为快捷入口降低视觉权重。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 数据前置',
                title: '经营概况置顶',
                text: '销售、毛利与在库成本首屏直出。'
              },
              {
                tag: '02 权重控制',
                title: '图标承高频 · 大卡作快捷',
                text: '下方图标区承载核心高频操作，弱化快速录入、扫码出库大卡视觉权重以突出图标。'
              },
              {
                tag: '03 模块分组',
                title: '业务独立分组',
                text: '机器管理、小店商城与上下游清晰区隔。'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'home-focus',
            hideCaption: true
          }
        ]
      },
      {
        id: 'peer-network',
        number: '03',
        title: '上下游业务分流',
        description: '按「有货 / 没货」拆分路径，配引导海报。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '有货 → 下游',
                title: '管理下游 / 代理',
                text: '独立承载同行清单与邀请分发。'
              },
              {
                tag: '没货 → 上游',
                title: '寻找上游货源',
                text: '独立浏览货盘，避免角色混杂。'
              }
            ]
          },
          {
            type: 'gallery',
            mediaIds: ['peer-core', 'peer-guides'],
            hideCaption: true
          }
        ]
      },
      {
        id: 'design-system',
        number: '04',
        title: '小程序设计体系',
        description: '以基础规范、组件与会员视觉统一首页、开单、统计与个人中心落地。',
        blocks: [
          {
            type: 'design-system-showcase',
            id: 'wanji-miniprogram-ds'
          }
        ]
      },
      {
        id: 'growth-marketing',
        number: '05',
        title: '加盟与经营海报',
        description: '加盟页聚焦门店信任表达；晒晒经营三态海报为设计探索方案。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '加盟视觉',
                title: '门店实拍 + 四大赋能',
                text: '聚焦货源、品牌与质量信任表达。'
              },
              {
                tag: '晒晒经营 · 设计探索中',
                title: '1 套模板适配 3 种状态（探索稿）',
                text: '探索将多角色收敛为动态模板以降低维护成本，尚未最终定稿。'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'franchise-final',
            hideCaption: true
          },
          {
            type: 'image',
            mediaId: 'share-posters',
            hideCaption: true
          }
        ]
      },
      {
        id: 'delivery',
        number: '06',
        title: '交付协作与复盘',
        description: '一周完成设计交付，上线当天响应异常。',
        blocks: [
          {
            type: 'flow',
            steps: [
              { step: '01', title: '需求理解', text: '梳理目标' },
              { step: '02', title: '设计初版', text: '确定方向' },
              { step: '03', title: 'AI 反馈', text: '辅助探索' },
              { step: '04', title: '人工调整', text: '决策精修' },
              { step: '05', title: 'Figma 交付', text: '研发落地' }
            ]
          },
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '12.18 上线响应',
                title: '旧版二维码兼容闭环',
                text: '联动客服提供临时方案，约 14:40 修复后同步。'
              },
              {
                tag: '复盘与下一步',
                title: '下一次从行为数据开始',
                text: '当前暂无功能级埋点，后续结合行为数据定优先级。'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'recycling-order-app',
    slug: 'recycling-order-app',
    order: 6,
    number: 6,
    featured: false,
    featuredOrder: null,
    archiveCategory: '交易平台',
    year: '2026',
    title: '二手数码线索交易平台',
    subtitle: '交易全生命周期设计与 AI 辅助交付',
    summary: '面向二手数码回收商家的 B 端移动端线索交易平台，2 天完成完整 UI/UX 设计交付，上线后已有 3,000+ 实际使用用户。',
    cardSummary: '交易全生命周期设计与 AI 辅助交付 · 2 天交付 · 3,000+ 用户。',
    background: '面向二手数码回收商家的线索交易功能模块（回收接单侠）。产品经理提供基础业务方案与原型，本人负责完善交互逻辑、页面状态、异常场景，制定视觉方向并借助 AI 在 2 天内完成完整设计交付。',
    archiveRole: 'UI/UX 设计（交互完善 · 状态与异常补齐 · 视觉方向 · AI 辅助交付）',
    contribution: '统一订单详情五态骨架，主动提出成交与 ERP 入库解耦、实际回收机型差异核对两项业务级交互优化，并借助 AI 在 2 天内沉淀业务组件库完成定稿交付。',
    thumbnail: 'assets/cases/recycling-order-app/01-hero-three-screens.webp?v=20261229-v67.5',
    thumbnailAlt: '二手数码线索交易平台三核心界面：线索大厅 2.0、订单详情与发布线索',
    previewImage: 'assets/cases/recycling-order-app/03-order-lifecycle-5states.webp?v=20261229-v67.5',
    previewImageAlt: '二手数码线索交易平台五种核心订单状态横向对照',
    category: 'MOBILE PRODUCT',
    type: 'B 端移动端产品',
    role: 'UI/UX 设计 · 交互完善与视觉交付',
    scope: '线索大厅 · 订单五态 · 业务优化 · 组件库',
    status: '已正式上线',
    published: true,
    detailReady: true,
    explicitMedia: true,
    heroMetrics: [
      { value: '2 天', label: '完整设计交付', note: '含交互完善、视觉、评审与定稿' },
      { value: '3,000+', label: '实际使用用户', note: '该新业务功能实际使用商家数' },
      { value: '已上线', label: '真实商业项目', note: '二手数码 B 端移动端线索交易' }
    ],
    palette: ['#fff6d6', '#fffdf5', '#f5e2a4'],
    ambient: '#e5b82a',
    posterTheme: 'orbit',
    imageKind: 'landscape',
    heroImage: 'assets/cases/recycling-order-app/01-hero-three-screens.webp?v=20261229-v67.7',
    heroImageAlt: '回收接单侠 2.0 核心界面：线索大厅、订单详情、发布求购/回收线索',
    media: [
      {
        id: 'hero-three-screens',
        src: 'assets/cases/recycling-order-app/01-hero-three-screens.webp?v=20261229-v67.7',
        alt: '回收接单侠 2.0 核心三界面：线索大厅、订单详情（待上门）、发布求购与回收线索',
        caption: ''
      },
      {
        id: 'trade-flow',
        src: 'assets/cases/recycling-order-app/01-trade-flow.webp?v=20261229-v67.7',
        alt: '二手数码线索交易平台 4+3 双行 7 步业务闭环流程图',
        caption: ''
      },
      {
        id: 'order-lifecycle-5states',
        src: 'assets/cases/recycling-order-app/03-order-lifecycle-5states.webp?v=20261229-v68.1',
        alt: '同一订单详情页骨架在待接单、待联系、待上门、已成交、已取消五种状态下的横向对照',
        caption: ''
      },
      {
        id: 'order-exceptions',
        src: 'assets/cases/recycling-order-app/04-order-exceptions.webp?v=20261229-v67.7',
        alt: '代表性异常场景界面：联系/接单超时、电话未打通、线索已被他人接单',
        caption: ''
      },
      {
        id: 'decouple-stocking',
        src: 'assets/cases/recycling-order-app/05-decouple-stocking.webp?v=20261229-v67.7',
        alt: '成交与 ERP 入库解耦流程对比与已成交未入库、已成交已入库真实界面局部放大',
        caption: ''
      },
      {
        id: 'model-mismatch-verify',
        src: 'assets/cases/recycling-order-app/06-model-mismatch-verify.webp?v=20261229-v67.7',
        alt: '实际回收机型差异核对三步闭环：核对实际机型、差异二次确认弹窗、订单留存双型号记录',
        caption: ''
      },
      {
        id: 'visual-incentive-system',
        src: 'assets/cases/recycling-order-app/07-visual-incentive-system.webp?v=20261229-v67.7',
        alt: '金黄色经营激励视觉体系：APP 上线宣传弹窗、平台补贴券、品牌功能色与 AI 辅助生成的四态 3D 头部插画',
        caption: ''
      },
      {
        id: 'components-library',
        src: 'assets/cases/recycling-order-app/08-components-library.webp?v=20261229-v67.7',
        alt: 'Figma 业务组件库真实导出：订单卡片、客户信息模块、倒计时状态、费用与补贴结算、表单状态与按钮变体',
        caption: ''
      }
    ],
    sections: [
      {
        id: 'overview',
        number: '01',
        title: '交易全链路',
        description: '产品经理提供基础方案与原型，本人完善交互逻辑、页面状态与视觉交付。',
        blocks: [
          {
            type: 'image',
            mediaId: 'trade-flow'
          }
        ]
      },
      {
        id: 'order-lifecycle',
        number: '02',
        title: '订单状态与异常设计',
        description: '一套统一订单详情骨架，按五种状态动态切换四类核心区域。',
        blocks: [
          {
            type: 'cards',
            columns: 4,
            items: [
              {
                tag: '01 状态头部',
                title: '五态视觉与 3D 插画',
                text: '清晰区分待接单、待联系、待上门、已成交与已取消。'
              },
              {
                tag: '02 倒计时提醒',
                title: '阶段时效与超时预警',
                text: '接单/拨号倒计时驱动履约，超时自动转红标提醒。'
              },
              {
                tag: '03 信息权限',
                title: '客户信息脱敏与解锁',
                text: '接单前隐藏手机号与地址，结算后解锁拨号与导航。'
              },
              {
                tag: '04 底部主操作',
                title: '按钮随状态动态切换',
                text: '0元接单 → 打电话 → 确认回收 → 去入库 / 查看记录。'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'order-lifecycle-5states'
          },
          {
            type: 'image',
            mediaId: 'order-exceptions'
          }
        ]
      },
      {
        id: 'business-optimization',
        number: '03',
        title: '两项业务优化',
        description: '针对上门回收真实痛点，主动提出并落地两项业务级决策。',
        blocks: [
          {
            type: 'summary',
            label: '优化 01 · 成交与入库解耦',
            text: '「将成交与入库解耦，减少上门回收场景下的现场操作负担。」'
          },
          {
            type: 'image',
            mediaId: 'decouple-stocking'
          },
          {
            type: 'summary',
            label: '优化 02 · 实际回收机型差异核对',
            text: '「补齐实际机型核对与差异确认，保留原始交易信息及真实回收记录。」'
          },
          {
            type: 'image',
            mediaId: 'model-mismatch-verify'
          }
        ]
      },
      {
        id: 'visual-incentive',
        number: '04',
        title: '视觉体系与激励氛围',
        description: '金黄色主色营造接单收益氛围；3D 插画由 AI 辅助生成。',
        blocks: [
          {
            type: 'image',
            mediaId: 'visual-incentive-system'
          }
        ]
      },
      {
        id: 'ai-collab-components',
        number: '05',
        title: 'AI 协作与组件沉淀',
        description: '明确人机分工并用规范与组件库收敛一致性，2 天完成交付。',
        blocks: [
          {
            type: 'flow',
            steps: [
              { step: '01', title: '理解原型', text: '补齐页面状态与异常路径' },
              { step: '02', title: '视觉与参考', text: '定金黄方向与插画参考图' },
              { step: '03', title: 'AI 辅助生成', text: '产出初版 UI 与 3D 插画' },
              { step: '04', title: '规范与组件', text: '固定 Token 搭建统一组件库' },
              { step: '05', title: '2 天定稿', text: '评审修改并完成最终交付' }
            ]
          },
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '本人负责',
                title: '交互、页面骨架与设计规范',
                text: '理解需求 · 补齐状态与异常 · 统一骨架 · 视觉方向与规范'
              },
              {
                tag: 'AI 辅助',
                title: '初版 UI、3D 插画与组件变体',
                text: '原型转初版 UI · 生成 3D 插画与图标 · 搭建 Figma 组件库'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'components-library'
          }
        ]
      }
    ]
  },
  {
    id: 'enterprise-finance',
    slug: 'enterprise-finance',
    order: 7,
    number: 7,
    featured: false,
    featuredOrder: null,
    archiveCategory: 'B端系统',
    year: '归档',
    title: '企业后台财务原型',
    summary: '围绕超管财务操作、权限边界与经营审计，设计可核对的管理流程与原型。',
    cardSummary: '财务流程、权限隔离与经营管理原型。',
    background: '企业内部经营与财务审批场景涉及高敏感权限操作，需明确角色边界与可追溯的审计核对流程。',
    archiveRole: '产品 / 交互原型设计（流程梳理与 UI 协作）',
    contribution: '围绕超管财务操作、权限隔离与经营审计核对，梳理核心业务流程并输出交互原型方案。',
    thumbnail: '',
    thumbnailAlt: '',
    previewImage: '',
    previewImageAlt: '',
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
    id: 'service-desk',
    slug: 'service-desk',
    order: 8,
    number: 8,
    featured: false,
    featuredOrder: null,
    archiveCategory: 'B端系统',
    year: '2026',
    title: '客服工作台体验优化',
    subtitle: '从客服一线发现问题，主动推动 B 端客服工作台体验优化。',
    summary: '在客服、客成轮岗中通过实际操作发现工作台痛点，主动提出优化方案；一期高频功能已验收上线，新版三栏工作台设计已交付研发。',
    cardSummary: '在客服轮岗中发现一线痛点，推动一期功能上线与新版工作台设计交付。',
    featuredSummary: '在客服、客成轮岗中发现使用痛点，推动 OCR 复制、快捷查询、待办等一期功能上线，新版三栏工作台已完成设计交付。',
    background: '在客服、客成轮岗过程中，通过实际操作发现工作台存在信息混杂、定位低效与频繁切屏问题，主动提出优化方案并推动分阶段推进。',
    archiveRole: '主动发起 · 体验诊断 · 交互设计 · 评审与交付',
    contribution: '从一线轮岗实操发现痛点，推动 OCR 复制、快捷查询、聊天区高度调整、待办管理验收上线与培训；完成新版工作台设计、可交互原型并交付研发。',
    thumbnail: 'assets/cases/service-desk/focus-sla-profile.webp',
    thumbnailAlt: '客服工作台 SLA 预警与客户画像缩略图',
    previewImage: 'assets/cases/service-desk/compare-after.webp',
    previewImageAlt: 'B2B 客服工作台新版三栏界面',
    category: 'PRODUCT & UX DESIGN',
    type: 'B2B WORKBENCH',
    role: '主动发起 · 交互重构 · 评审交付',
    scope: '一线调研 · 一期体验优化 · 新版三栏工作台',
    status: '一期已上线 · 新版研发中（预计 2027.01.04）',
    contentStatus: '',
    published: true,
    detailReady: true,
    explicitMedia: true,
    palette: ['#e6eef9', '#f3f7fc', '#d5e4f7'],
    ambient: '#7fa4d8',
    posterTheme: 'orbit',
    imageKind: 'wide',
    heroImage: 'assets/cases/service-desk/hero-workbench.webp',
    heroImageAlt: '企业经营管理平台客服工作台新版设计主界面',
    heroAction: {
      label: '体验交互原型',
      href: 'assets/cases/service-desk/prototype.html',
      note: '新版工作台脱敏演示 · 支持直接点击体验'
    },
    poster: {
      src: 'assets/cases/service-desk/poster-float.webp?v=20261225-v60.35',
      alt: '客服工作台体验优化主界面与客户画像特写'
    },
    posterMode: 'float',
    media: [
      {
        id: 'hero-workbench',
        src: 'assets/cases/service-desk/hero-workbench.webp',
        alt: '服务接待工作台新版设计方案'
      },
      {
        id: 'compare-layout',
        beforeImage: 'assets/cases/service-desk/compare-before.webp',
        afterImage: 'assets/cases/service-desk/compare-after.webp',
        beforeLabel: '旧版工作台',
        afterLabel: '新版工作台方案',
        alt: '客服工作台旧版与新版方案对比'
      },
      {
        id: 'focus-sla-profile',
        src: 'assets/cases/service-desk/focus-sla-profile.webp',
        alt: '超时预警条、优先级队列与右侧客户画像特写'
      },
      {
        id: 'focus-customer-info',
        src: 'assets/cases/service-desk/focus-customer-info.webp',
        alt: '右侧客户信息面板：服务记录、客户资料与群成员分组'
      },
      {
        id: 'focus-quick-reply',
        src: 'assets/cases/service-desk/focus-quick-reply.webp',
        alt: '单群自动回复开关、输入区与团队共享快捷回复特写'
      },
      {
        id: 'focus-daily-issues',
        src: 'assets/cases/service-desk/focus-daily-issues.webp',
        alt: '接待日报与问题复盘'
      }
    ],
    sections: [
      {
        id: 'frontline-discovery',
        number: '01',
        title: '从一线发现问题',
        description: '在客服、客成轮岗中通过实际接待发现工作台体验问题，主动提出方案并推动改版。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / 信息混杂',
                title: '群内角色难区分',
                text: '多群并行接待时，客户、客服与技术消息混在一起，容易漏看提问。'
              },
              {
                tag: '02 / 定位低效',
                title: '超时与首问难追踪',
                text: '等待时长分散在列表与长对话中，忙时难以及时发现快超时的客户。'
              },
              {
                tag: '03 / 频繁切屏',
                title: '查资料与操作割裂',
                text: '查客户资料、抄截图单号、记待办都要反复切页，打断回复节奏。'
              }
            ]
          }
        ]
      },
      {
        id: 'before-after',
        number: '02',
        title: '改版前后对比',
        description: '拖动滑块对比旧版工作台与新版三栏方案的布局变化。',
        blocks: [
          {
            type: 'compare',
            mediaId: 'compare-layout'
          },
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / 空间',
                title: '独立全屏三栏布局',
                text: '去掉多余后台导航，左列表、中对话、右资料同屏显示。'
              },
              {
                tag: '02 / 辨识',
                title: '左右分栏 + 身份色',
                text: '一眼区分客户、客服与技术消息，减轻长群聊扫读压力。'
              },
              {
                tag: '03 / 效率',
                title: '高频操作集中展示',
                text: '把超时提醒、客户资料和快捷回复放在同一屏内，减少切页。'
              }
            ]
          }
        ]
      },
      {
        id: 'core-decisions',
        number: '03',
        title: '核心设计决策',
        description: '新版工作台四项核心模块设计稿，按实际接待动线展开。',
        blocks: [
          {
            type: 'decision-stack',
            items: [
              {
                step: '01',
                title: '超时预警与优先级队列',
                badge: '新版方案',
                problem: '多群同时接待时，等待时间分散在列表中，临近超时才容易发现。',
                solution: '顶部汇总超时状态并用颜色区分等待时长，紧急会话排前，支持一键定位未回首问。',
                mediaId: 'focus-sla-profile'
              },
              {
                step: '02',
                title: '客户画像与群成员信息',
                badge: '新版方案',
                problem: '回复时需要反复切页查客户版本、权益和群内角色。',
                solution: '右侧固定客户信息面板，同屏查看服务记录、客户资料和平台/客户成员分组。',
                mediaId: 'focus-customer-info'
              },
              {
                step: '03',
                title: '快捷回复与自动回执',
                badge: '新版方案',
                problem: '常见操作指引反复手打，团队常用话术分散在个人记录里。',
                solution: '提供团队共享图文话术库与单群自动回复开关，插入后可修改再发。',
                mediaId: 'focus-quick-reply'
              },
              {
                step: '04',
                title: '接待日报与问题复盘',
                badge: '新版方案',
                problem: '每天的咨询分类和未解决首问缺少汇总，团队难以复盘共性问题。',
                solution: '按日统计接待量、问题分布与首问原文，方便团队追踪未处理项。',
                mediaId: 'focus-daily-issues'
              }
            ]
          }
        ]
      },
      {
        id: 'delivery-rollout',
        number: '04',
        title: '交付与研发',
        description: '按需求拆分、产品评审与分阶段交付推进，严格区分一期已上线与新版研发中功能。',
        blocks: [
          {
            type: 'flow',
            steps: [
              {
                step: '01',
                title: '需求拆分',
                text: '将一线痛点拆分为可快速上线的一期体验优化，以及独立重构的新版工作台方案。'
              },
              {
                step: '02',
                title: '产品评审',
                text: '结合一线操作场景对齐需求优先级、状态流转与交互细节，确认分阶段开发范围。'
              },
              {
                step: '03',
                title: '研发交付',
                text: '一期四项优化已完成验收与团队使用培训；新版设计稿与交互原型已交付研发开发中。'
              }
            ]
          },
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '已上线 · 一期优化',
                title: 'OCR 复制 · 快捷查询 · 聊天区高度 · 待办管理',
                text: '已完成研发验收与客服使用培训并正式上线，解决截图抄录、切屏查询、对话可视区与待办遗漏问题。'
              },
              {
                tag: '设计已交付 · 研发中',
                title: '新版三栏工作台（四大核心模块）',
                text: '包含超时预警、客户信息面板、共享快捷回复与接待日报，高保真设计稿及原型已交付，当前研发开发中。'
              }
            ]
          }
        ]
      },
      {
        id: 'live-prototype',
        number: '05',
        title: '可交互原型',
        description: '新版工作台脱敏桌面端原型，可直接点击体验接待流程。',
        blocks: [
          {
            type: 'embed',
            mode: 'launch',
            eyebrow: 'INTERACTIVE PROTOTYPE · DESKTOP FULL VIEW',
            title: 'B2B 客服工作台 · 新版可交互演示',
            note: '脱敏桌面端原型，支持点击体验模拟来信、快捷回复与接待日报。',
            chips: ['模拟客户来信', '快捷回复共享库', '接待日报', '问题与知识中心'],
            ctaLabel: '全屏体验交互原型',
            previewImage: 'assets/cases/service-desk/compare-after.webp',
            src: 'assets/cases/service-desk/prototype.html'
          }
        ]
      }
    ]
  },
  {
    id: 'xiao-fa-ting',
    slug: 'xiao-fa-ting',
    order: 9,
    number: 9,
    featured: true,
    featuredOrder: 4,
    archiveCategory: '交易平台',
    year: '2026',
    title: '小小法庭体验设计',
    subtitle: '面向二手数码交易售后争议，设计买家、卖家与同行法官的多角色裁决体验。',
    summary: '约一周完成三角色案件详情骨架、法官盲投交互、四级成长体系界面与 AI 辅助 3D 手机法官 IP 视觉，2026 年 7 月正式上线。',
    cardSummary: '统一三角色案件详情骨架，设计盲投防误触交互与 AI 辅助 3D 手机法官 IP。',
    featuredSummary: '用一套动态详情骨架统一三方视角，结合盲投防误触交互与 AI 辅助 3D 手机法官 IP 建立同行裁决信任感。',
    background: '二手数码平台售后协商无果时，买家可发起同行评理，引入 7 位同行评判员盲投初判，降低客服人工鉴定压力。',
    archiveRole: 'UI/UX 设计 · 交互状态设计 · IP 创意及 AI 辅助视觉制作',
    contribution: '负责买家、卖家与法官三角色页面结构与状态流转设计、盲投交互及四级成长体系界面，提出 3D 手机法官 IP 与头像框方向并借助 AI 生成落地。',
    thumbnail: 'assets/cases/xiao-fa-ting/plate-role-compare.webp?v=20261230-v70.1',
    thumbnailAlt: '小小法庭买家卖家与同行法官三方视角缩略图',
    previewImage: 'assets/cases/xiao-fa-ting/plate-judge-sequence.webp?v=20261230-v70.1',
    previewImageAlt: '小小法庭同行盲投判断与裁决流程界面',
    category: 'PEER DISPUTE RESOLUTION',
    type: 'PEER DISPUTE RESOLUTION',
    role: 'UI/UX 交互 · IP 创意（AI 辅助）',
    scope: '三角色详情 · 盲投交互 · 视觉与成长体系',
    status: '2026.07 已上线（日均约 20 起）',
    contentStatus: '',
    explicitMedia: true,
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#f8e6e2', '#fdf7f5', '#edd5cf'],
    ambient: '#cf8f87',
    posterTheme: 'ribbon',
    imageKind: 'wide',
    heroImage: 'assets/cases/xiao-fa-ting/plate-hero.webp?v=20261230-v70.4',
    heroImageAlt: '小小法庭核心界面总览',
    heroCaption: '',
    poster: {
      src: 'assets/cases/xiao-fa-ting/poster-float.webp?v=20261225-v60.34',
      alt: '小小法庭核心界面总览'
    },
    posterMode: 'float',
    media: [
      {
        id: 'role-compare',
        src: 'assets/cases/xiao-fa-ting/plate-role-compare.webp?v=20261230-v70.1',
        alt: '买家视角、卖家视角与法官视角三方对照',
        caption: ''
      },
      {
        id: 'stage-zoom',
        src: 'assets/cases/xiao-fa-ting/plate-stage-zoom.webp?v=20261230-v70.1',
        alt: '额外补证、投票中与初判公布三阶段特写',
        caption: ''
      },
      {
        id: 'judge-sequence',
        src: 'assets/cases/xiao-fa-ting/plate-judge-sequence.webp?v=20261230-v70.1',
        alt: '投票前盲审、理由确认、投后解锁与结果复盘四步时序',
        caption: ''
      },
      {
        id: 'perks-compare',
        src: 'assets/cases/xiao-fa-ting/plate-perks-compare.webp?v=20261225-v60.26',
        alt: '四级成长页当前态、待升级预览与生态共创官皮肤',
        caption: ''
      },
      {
        id: 'emotion-contrast',
        src: 'assets/cases/xiao-fa-ting/plate-emotion-contrast.webp?v=20261225-v60.26',
        alt: '工作台荣誉视觉 vs 纠纷详情冷静视觉对比',
        caption: ''
      }
    ],
    sections: [
      {
        id: 'background',
        number: '01',
        title: '为什么需要同行评理',
        description: '售后协商无果后引入认证同行盲投，解决客服难以鉴定二手数码机况的痛点。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '传统客服',
                title: '鉴定难、易质疑',
                text: '缺乏成色与拆修判断经验，买卖双方对人工仲裁认可度低。'
              },
              {
                tag: '同行评理',
                title: '7 位同行盲投初判',
                text: '售后协商无果，买家发起评理；初判公布后支持 1 次申诉复审。'
              }
            ]
          }
        ]
      },
      {
        id: 'business-flow',
        number: '02',
        title: '把复杂纠纷变成清晰流程',
        description: '完整串联 7 个阶段，并单列举证超时判败与唯一申诉规则。',
        blocks: [
          {
            type: 'custom-visual',
            id: 'xft-flow'
          }
        ]
      },
      {
        id: 'unified-skeleton',
        number: '03',
        title: '一套详情骨架，适配三种角色',
        description: '同一页面结构按「角色 × 阶段」动态切换身份脱敏、倒计时、进度结果与操作权限。',
        blocks: [
          {
            type: 'custom-visual',
            id: 'xft-role-matrix'
          },
          {
            type: 'image',
            mediaId: 'role-compare',
            hideCaption: true
          },
          {
            type: 'image',
            mediaId: 'stage-zoom',
            hideCaption: true
          }
        ]
      },
      {
        id: 'judge-voting',
        number: '04',
        title: '让法官独立、清楚地完成判断',
        description: '投前盲审隐藏店名与同僚意见，两步确认提交即锁定，投后立刻解锁已投匿名意见。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '投票前盲审',
                title: '隐藏店名与同僚意见',
                text: '置顶争议与机况信息，避免从众与熟人偏见。'
              },
              {
                tag: '两步锁定',
                title: '选立场 + 填理由不可修改',
                text: '弹窗二次确认防误触，提交后立场与理由即锁定。'
              },
              {
                tag: '投后即解锁',
                title: '立即看已投匿名意见',
                text: '无需等结案即可参考同僚视角，结案后查看完整复盘。'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'judge-sequence',
            hideCaption: true
          }
        ]
      },
      {
        id: 'growth-visual',
        number: '05',
        title: '让同行参与拥有身份与成长感',
        description: '四级视觉随等级进阶，荣誉场景强化激励、判案页保持冷静。',
        blocks: [
          {
            type: 'custom-visual',
            id: 'xft-ip-showcase'
          },
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '行业关联',
                title: '手机轮廓贴合二手数码',
                text: '以手机作为法官 IP 原型，与二手数码交易场景天然关联。'
              },
              {
                tag: '四级联动',
                title: '色系、IP、头像框同步',
                text: '见习至核心四级在主题色、3D 形象、头像框与权益卡间一致联动。'
              },
              {
                tag: '情绪匹配',
                title: '荣誉强反馈 · 判案保克制',
                text: '工作台与成长页强化荣誉激励，纠纷详情页回归冷静中立。'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'perks-compare',
            hideCaption: true
          },
          {
            type: 'image',
            mediaId: 'emotion-contrast',
            hideCaption: true
          }
        ]
      },
      {
        id: 'reflection',
        number: '06',
        title: '上线观察与后续设想',
        description: '2026 年 7 月已上线（日均约 20 起）；以下三项为尚未上线的后续优化设想。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '后续设想 · 尚未上线',
                title: '举证效率',
                text: '按争议类型动态指引关键凭证，自动关联平台质检与交易存证。'
              },
              {
                tag: '后续设想 · 尚未上线',
                title: '投票机制',
                text: '引入 4:3 高分歧复审、准确率校准与法官主动回避换单机制。'
              },
              {
                tag: '后续设想 · 尚未上线',
                title: '信息透明度',
                text: '补充脱敏判责摘要、清晰申诉规则说明与终局执行回执。'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'ai-ticket-platform',
    slug: 'ai-ticket-platform',
    order: 0,
    number: 10,
    featured: true,
    featuredOrder: 1,
    archiveCategory: 'B端系统',
    year: '2026.12',
    title: 'AI 协作与任务调度平台',
    subtitle: '让多个 AI 形成可调度、可验收、可追溯的工作闭环。',
    summary: '让多个 AI 形成可调度、可验收、可追溯的工作闭环。',
    cardSummary: '个人项目：独立定义多 AI 调度、交叉验收与同单返工闭环，当天搭建并投入个人工作。',
    background: '日常同时使用 Gemini、Antigravity、Codex、ChatGPT 与 Figma AI，重复传指令、进度黑盒、验收无标准与返工断层。',
    archiveRole: '个人项目 · 产品设计 / UI·UX / AI 协作开发 · 2026.12',
    contribution: '独立提出产品构想、八条工单流转规则、交叉验收与同单返工折叠机制，由 AI 辅助实现并在真实任务中持续迭代。',
    thumbnail: 'assets/cases/ai-ticket-platform/01-trio-hero.webp?v=20261229-v67.8',
    thumbnailAlt: 'AI 协作与任务调度平台三模块真实界面：群聊、任务与我的 AI',
    previewImage: 'assets/cases/ai-ticket-platform/03-task-board-real.webp?v=20261229-v67.8',
    previewImageAlt: 'AI 协作与任务调度平台任务管理与五阶段流转界面（已脱敏）',
    category: 'AI WORKFLOW & ORCHESTRATION',
    type: 'AI WORKFLOW & ORCHESTRATION',
    role: '独立产品交互设计 · AI 辅助开发',
    scope: '个人项目 · 群聊 · 任务调度 · 我的 AI',
    status: '已投入个人实际工作，持续迭代',
    contentStatus: '',
    explicitMedia: true,
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    heroMetrics: [
      { value: '1 天', label: '搭建并投入使用', note: '上午搭建可用版本，下午投入真实工作' },
      { value: '5 阶段', label: '完整调度闭环', note: '派单 → 执行 → 技术验收 → 人工验收 → 完成' },
      { value: '个人项目', label: '自主定义 · AI 实现', note: '独立定义业务规则与交互，AI 辅助开发' }
    ],
    palette: ['#ffffff', '#fafafa', '#f0f0ee'],
    ambient: '#888884',
    posterTheme: 'ribbon',
    imageKind: 'wide',
    heroImage: 'assets/cases/ai-ticket-platform/01-trio-hero.webp?v=20261229-v67.8',
    heroImageAlt: 'AI 协作与任务调度平台三模块真实界面（已脱敏）：群聊、任务与我的 AI',
    heroCaption: '',
    poster: {
      src: 'assets/cases/ai-ticket-platform/poster-float.webp?v=20261230-v71.6',
      alt: 'AI 协作与任务调度平台群聊任务卡与子任务看板'
    },
    posterMode: 'float',
    media: [
      {
        id: 'trio-hero',
        src: 'assets/cases/ai-ticket-platform/01-trio-hero.webp?v=20261229-v67.8',
        alt: 'AI 协作与任务调度平台三模块真实界面：群聊、任务与我的 AI',
        caption: ''
      },
      {
        id: 'dispatch-arch',
        src: 'assets/cases/ai-ticket-platform/02-ai-dispatch-arch.webp?v=20261230-v70.9',
        alt: 'AI 调度关系图：我负责需求定义与最终验收，Muse 通过电脑控制统一调度 Gemini、Codex、ChatGPT 与 Figma AI',
        caption: ''
      },
      {
        id: 'group-task-card',
        src: 'assets/cases/ai-ticket-platform/02-group-task-card-real.webp?v=20261230-v71.1',
        alt: '群聊任务卡与工单联动真实截图（已脱敏）：自然语言派单、指定 AI、实时任务卡与快捷验收',
        caption: '群聊与工单联动 · 群内实时生成任务卡，同步执行人、验收人、子任务进度与快捷操作'
      },
      {
        id: 'task-board',
        src: 'assets/cases/ai-ticket-platform/03-task-board-real.webp?v=20261230-v71.1',
        alt: '真实任务管理界面（已脱敏），展示六类工单统计（含已关闭）与未拆子任务执行态',
        caption: '六类任务统计（新增「已关闭」终态）· 未拆子任务仅显示执行中'
      },
      {
        id: 'my-ai-config',
        src: 'assets/cases/ai-ticket-platform/04-my-ai-config-real.webp?v=20261229-v67.8',
        alt: '真实我的 AI 配置界面（已脱敏），展示成员角色分工与在手任务数',
        caption: ''
      },
      {
        id: 'five-stage-flow',
        src: 'assets/cases/ai-ticket-platform/05-five-stage-flow.webp?v=20261230-v71.1',
        alt: '五阶段任务流转、低风险免人工验收、原工单返工与独立关闭终止分支图',
        caption: ''
      },
      {
        id: 'subtasks-real',
        src: 'assets/cases/ai-ticket-platform/05-subtasks-real.webp?v=20261230-v71.1',
        alt: '真实子任务拆解截图（已脱敏）：7 条可验证子任务、0/7 进度计算、独立执行按钮与追加需求',
        caption: '子任务驱动进度 · 拆分为可验证子任务后按完成数算进度，支持单条执行与中途追加'
      },
      {
        id: 'close-confirm-crop',
        src: 'assets/cases/ai-ticket-platform/05-close-confirm-crop.webp?v=20261230-v71.1',
        alt: '任务关闭二次确认局部特写：点击关闭后原地变为「确认关闭?不做了」防误触',
        caption: '任务关闭二次确认 · 防误操作，确认后停止执行并保留历史记录'
      },
      {
        id: 'rework-real',
        src: 'assets/cases/ai-ticket-platform/05-rework-real.webp?v=20261229-v67.8',
        alt: '真实多轮返工工单截图：同一工单内沉淀六轮返工与重开记录',
        caption: ''
      },
      {
        id: 'evidence-eight-rules',
        src: 'assets/cases/ai-ticket-platform/06-evidence-eight-rules.webp?v=20261229-v67.8',
        alt: '原始对话真实截图：独立提出固定五阶段主流程与八条工单流转规则',
        caption: ''
      },
      {
        id: 'evidence-same-ticket',
        src: 'assets/cases/ai-ticket-platform/08-evidence-same-ticket.webp?v=20261229-v67.8',
        alt: '原始对话真实截图：提出同一问题合并回原工单处理并按轮次编号记录',
        caption: ''
      },
      {
        id: 'auth-limitation',
        src: 'assets/cases/ai-ticket-platform/11-auth-limitation-real.webp?v=20261229-v67.8',
        alt: '已脱敏真实授权与任务界面，左侧显示高频 Computer control 电脑控制批准记录',
        caption: ''
      }
    ],
    sections: [
      {
        id: 'why',
        number: '01',
        title: '项目背景',
        description: '电脑里有 Gemini、Codex、ChatGPT、Antigravity，各干各的，协作靠复制粘贴。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '真实痛点',
                title: '多 AI 工具并行，协作全靠人工搬运',
                text: '反复复制需求与反馈、进度不透明、AI 宣布完成不等于做对、多轮修改散落在不同对话里难以追溯。'
              },
              {
                tag: '产品定位',
                title: '不是多一个 AI，而是管好已有 AI',
                text: '通过一个统一调度入口，把派单、执行、交叉验收与返工收敛在同一套可追踪的工作闭环里。'
              }
            ]
          }
        ]
      },
      {
        id: 'architecture',
        number: '02',
        title: '产品架构',
        description: '群聊负责自然语言派单与任务卡联动，任务管六类状态与历史，我的 AI 配成员职责；通过电脑控制完成调度。',
        blocks: [
          {
            type: 'image',
            mediaId: 'dispatch-arch',
            hideCaption: true
          },
          {
            type: 'image',
            mediaId: 'group-task-card',
            hideCaption: false
          },
          {
            type: 'gallery',
            mediaIds: ['task-board', 'my-ai-config']
          }
        ]
      },
      {
        id: 'decisions',
        number: '03',
        title: '任务调度机制',
        description: '五阶段主流程、低风险免人工分支、独立关闭留痕与原单返工。',
        blocks: [
          {
            type: 'image',
            mediaId: 'five-stage-flow',
            hideCaption: true
          },
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 执行验收分离',
                title: '交叉验收 + 免人工分支',
                text: '另一 AI 独立做技术检查，设计类默认人工确认；低风险任务可按配置免人工，仍须过技术验收。'
              },
              {
                tag: '02 子任务驱动进度',
                title: '可验证子任务算进度',
                text: '未拆子任务仅显示执行中；拆解后每条可独立执行并按实际完成数算进度，支持中途追加需求。'
              },
              {
                tag: '03 关闭与原单返工',
                title: '二次确认关闭 · 留痕可追溯',
                text: '新增独立「已关闭」终止态，内联二次确认防误触并保留记录；返工回到原工单按轮次留痕。'
              }
            ]
          },
          {
            type: 'gallery',
            mediaIds: ['subtasks-real', 'close-confirm-crop']
          },
          {
            type: 'image',
            mediaId: 'rework-real'
          }
        ]
      },
      {
        id: 'process',
        number: '04',
        title: '设计演进',
        description: '跳过传统 PRD，在真实任务中迭代收敛核心规则。',
        blocks: [
          {
            type: 'flow',
            steps: [
              {
                step: '01',
                title: '否定复制指令初版',
                text: '否决仅生成指令手动复制的初版，提出借助电脑控制直接调度已有 AI。'
              },
              {
                step: '02',
                title: '独立提出八条规则',
                text: '一次性定义固定五阶段、交叉验收、人工确认、真实子任务进度与五类异常。'
              },
              {
                step: '03',
                title: '确立同单返工与折叠',
                text: '同一问题回原工单按轮次留痕，历史记录默认折叠、按需展开。'
              }
            ]
          },
          {
            type: 'gallery',
            mediaIds: ['evidence-eight-rules', 'evidence-same-ticket']
          }
        ]
      },
      {
        id: 'outcomes',
        number: '05',
        title: '实际应用',
        description: '上午搭建可用版本，下午已投入个人实际工作。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '真实任务验证',
                title: '投入日常设计与站内迭代',
                text: '已用于个人作品集改版、Harper AI 知识库整理与 Figma 宣传策划修改等真实任务，完整跑通调度、交叉验收与同单返工闭环。'
              },
              {
                tag: '初期体验与边界',
                title: '减少切换与重复沟通',
                text: '切实减少了软件切换与重复指令传递，任务进度与返工更清晰；现阶段仅限短期个人体验，暂无长期统计或量化效率数据。'
              }
            ]
          }
        ]
      },
      {
        id: 'reflection',
        number: '06',
        title: '复盘与局限',
        description: '自动化不等于失去控制，严格区分当前局限与后续规划。',
        blocks: [
          {
            type: 'image',
            mediaId: 'auth-limitation'
          },
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '当前限制（已确认）',
                title: '频繁授权 · 手动恢复 · 意图误判',
                text: '1）依赖电脑控制需频繁批准授权；2）任务中断后仍需手动恢复（曾尝试自动恢复但尚未完全实现）；3）群聊输入「@Codex 卡在哪里了？」会被误判为新工单。'
              },
              {
                tag: '后续方向（未实现，规划中）',
                title: '连续性恢复与群聊意图识别',
                text: '在授权合规前提下改善操作连续性与安全中断恢复；优化群聊意图识别，区分新建任务、查进度、补充需求、返工与普通交流，继续保留人工最终验收。'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'enterprise-website-redesign',
    slug: 'enterprise-website-redesign',
    order: 11,
    number: 11,
    featured: false,
    featuredOrder: null,
    archiveCategory: '企业官网',
    year: '2026',
    title: '企业官网重构',
    subtitle: '整合多元业务，建立统一的品牌展示与获客入口。',
    summary: '多业务官网架构重构与 AI 辅助设计交付，整合经营管理、同行交易、经营培训与品牌加盟四大业务体系，2026 年 12 月 1 日完成交付，目前待上线。',
    cardSummary: '多业务官网架构重构与 AI 辅助设计交付',
    background: '随着公司业务从单一 ERP 系统扩展至同行交易、经营培训及品牌加盟，原官网的信息架构已无法有效承载多元业务，用户难以快速定位所需产品与服务。本次重构围绕多业务整合、统一视觉体验及商业获客入口展开。',
    archiveRole: '主导 UI/UX 设计（与一名产品经理协作完成）',
    contribution: '负责需求梳理与业务资料整理、官网信息架构设计、全站 UI/UX 与响应式设计、设计规范建立、AI 辅助代码实现及多轮评审修改，并负责内容管理后台中的 SEO 配置、文章管理与资料管理模块。',
    thumbnail: 'assets/cases/enterprise-website-redesign/hero-cover.webp?v=20261230-v72.0',
    thumbnailAlt: '企业官网重构主视觉：桌面端首页、进销存产品页与 390px 移动端响应式界面组合',
    previewImage: 'assets/cases/enterprise-website-redesign/hero-cover.webp?v=20261230-v72.0',
    previewImageAlt: '企业官网重构主视觉：桌面端首页、进销存产品页与 390px 移动端响应式界面组合',
    category: 'WEB DESIGN · ENTERPRISE WEBSITE',
    type: '企业官网 / Web Design',
    role: '主导 UI/UX 设计',
    scope: '信息架构、全站 UI/UX、响应式设计',
    period: '约 2 周（设计与评审）',
    implementation: 'AI 辅助实现',
    status: '已交付 · 待上线',
    published: true,
    detailReady: true,
    explicitMedia: true,
    palette: ['#e9f3ff', '#f4f8fd', '#d6e7fb'],
    ambient: '#0a5fbf',
    posterTheme: 'ledger',
    imageKind: 'landscape',
    heroImage: 'assets/cases/enterprise-website-redesign/hero-cover.webp?v=20261230-v72.0',
    heroImageAlt: '企业官网重构多端主视觉：官网首页、ERP 产品页与移动端页面真实交付截图组合',
    media: [
      {
        id: 'hero-cover',
        src: 'assets/cases/enterprise-website-redesign/hero-cover.webp?v=20261230-v72.0',
        alt: '企业官网重构多端主视觉：官网首页、ERP 产品页与移动端页面真实交付截图组合',
        caption: ''
      },
      {
        id: 'ia-overview',
        src: 'assets/cases/enterprise-website-redesign/01-ia-overview.webp?v=20261230-v72.0',
        alt: '企业官网重构信息架构图：原官网瓶颈、业务化导航重组、四大业务体系与六阶段经营方案',
        caption: ''
      },
      {
        id: 'home-staged-modules',
        src: 'assets/cases/enterprise-website-redesign/01-home-staged-modules.webp?v=20261230-v72.0',
        alt: '官网首页四大业务切换模块与从入行到连锁六阶段经营方案真实页面截图',
        caption: ''
      },
      {
        id: 'erp-showcase',
        src: 'assets/cases/enterprise-website-redesign/02-erp-showcase.webp?v=20261230-v72.0',
        alt: '进销存 ERP 产品页真实页面截图：门店版与企业版切换、核心能力与入库流程展示',
        caption: ''
      },
      {
        id: 'multi-business-pages',
        src: 'assets/cases/enterprise-website-redesign/02-multi-business-pages.webp?v=20261230-v72.0',
        alt: '多业务页面真实截图组合：同行交易首屏与买卖家双视角切换、经营培训真实课堂场景、品牌加盟辅助承接页',
        caption: ''
      },
      {
        id: 'design-tokens',
        src: 'assets/cases/enterprise-website-redesign/02-design-tokens.webp?v=20261230-v72.0',
        alt: '从交付工程 tokens.css 提取的真实 Design Tokens：品牌色与中性色阶、7 级字号、间距、圆角与 1280px 版心规范',
        caption: ''
      },
      {
        id: 'responsive-pair',
        src: 'assets/cases/enterprise-website-redesign/02-responsive-pair.webp?v=20261230-v72.0',
        alt: '桌面端 1440px 与移动端 390px 响应式适配真实截图对照',
        caption: ''
      },
      {
        id: 'conversion-content',
        src: 'assets/cases/enterprise-website-redesign/03-conversion-content.webp?v=20261230-v72.0',
        alt: '免费试用留资表单与行业洞察内容中心真实页面截图（测试阅读数据已脱敏）',
        caption: ''
      },
      {
        id: 'cms-admin',
        src: 'assets/cases/enterprise-website-redesign/03-cms-admin.webp?v=20261230-v72.0',
        alt: '内容管理后台个人负责模块真实截图：页面 SEO 配置、文章管理与资料管理',
        caption: ''
      }
    ],
    sections: [
      {
        id: 'ia-redesign',
        number: '01',
        title: '信息架构重构 · 让复杂业务更容易被找到',
        description: '随着业务从单一 ERP 扩展至经营管理、同行交易、经营培训与品牌加盟，原官网已无法承载多元服务。与产品经理共同讨论确定导航业务化命名与分阶段方案思路，由本人主导完成信息架构与界面落地。',
        blocks: [
          {
            type: 'image',
            mediaId: 'ia-overview'
          },
          {
            type: 'image',
            mediaId: 'home-staged-modules'
          },
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '导航业务化命名',
                title: '从品牌名称转向用户需求表达',
                text: '将顶栏导航重构为「产品服务、行业洞察、二手经营、二手交易、开多店」等业务语义入口，降低新访客识别成本（团队共创决策，本人设计落地）。'
              },
              {
                tag: '分阶段方案承接',
                title: '覆盖从入行到连锁六类客户',
                text: '首页按「想入行、单店老板、团队工作室、连锁多店、批发同行、想加盟」拆分痛点与路径，把多业务整合为清晰可达的入口。'
              }
            ]
          }
        ]
      },
      {
        id: 'visual-system',
        number: '02',
        title: '统一的多业务视觉体验 · 一套规范，多种业务场景',
        description: '围绕经营管理、同行交易、经营培训及品牌加盟四类页面，建立统一的设计变量与组件规范，既保持集团级官网一致性，又兼顾各业务场景的表达重点。',
        blocks: [
          {
            type: 'image',
            mediaId: 'erp-showcase'
          },
          {
            type: 'image',
            mediaId: 'multi-business-pages'
          },
          {
            type: 'image',
            mediaId: 'design-tokens'
          },
          {
            type: 'image',
            mediaId: 'responsive-pair'
          }
        ]
      },
      {
        id: 'conversion-cms',
        number: '03',
        title: '商业转化与内容运营 · 从品牌展示到运营转化',
        description: '打通官网各业务页至免费试用留资与行业洞察内容的转化路径，并配套设计交付内容管理后台中本人负责的 SEO 配置、文章管理与资料管理模块。',
        blocks: [
          {
            type: 'image',
            mediaId: 'conversion-content'
          },
          {
            type: 'image',
            mediaId: 'cms-admin'
          },
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '后台模块 01',
                title: '页面 SEO 配置',
                text: '集中维护 11 个核心栏目页的页面标题与描述，留空自动沿用页面默认值，支持一键保存并发布至前台。'
              },
              {
                tag: '后台模块 02',
                title: '文章管理',
                text: '覆盖行业资讯、企业动态、产品更新与常见问题分类维护，支持草稿/发布状态切换及 Word/PDF 内容导入。'
              },
              {
                tag: '后台模块 03',
                title: '资料管理',
                text: '面向前台行业洞察侧栏的免费资料包，支持文档上传、排序上下移、在线状态管理与下载记录导出。'
              }
            ]
          }
        ]
      },
      {
        id: 'ai-native-delivery',
        number: '04',
        title: 'AI 原生设计与交付 · 从设计决策到可运行网页',
        description: '跳过传统静态稿交接，在 2026 年 11 月至 12 月约 2 周内与一名产品经理协作，结合 Codex、Claude 与 Antigravity 完成设计决策、代码实现与多轮评审迭代。',
        blocks: [
          {
            type: 'flow',
            steps: [
              {
                step: '01',
                title: '需求梳理与信息架构',
                text: '梳理四大业务资料与导航命名，确立分阶段承接与全站页面地图。'
              },
              {
                step: '02',
                title: '视觉与交互设计',
                text: '定义品牌色阶、字号间距规范、各业务页版式与买卖家/版本等交互状态。'
              },
              {
                step: '03',
                title: 'AI 辅助代码实现',
                text: '借助 Codex、Claude、Antigravity 将设计决策直接落为可运行的响应式网页。'
              },
              {
                step: '04',
                title: '多轮评审与交付',
                text: '在真实浏览器中逐轮评审、修正文案与响应式细节，于 2026 年 12 月 1 日完成交付。'
              }
            ]
          },
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '人机协作边界',
                title: '人主导设计决策，AI 辅助工程落地',
                text: '信息架构、页面层级、视觉规范、交互细节及评审取舍由本人主导把控；AI 承担页面搭建、样式变量同步与局部迭代的辅助实现，不替代设计判断。'
              },
              {
                tag: '交付清单与当前状态',
                title: '2026.12.01 已交付 · 待上线',
                text: '交付多业务官网前台、桌面与移动端响应式实现、统一设计规范（tokens.css）、内容管理后台相关模块（SEO / 文章 / 资料管理）及可运行工程与交付文档；项目目前待上线，暂无上线后运营数据。'
              }
            ]
          }
        ]
      }
    ]
  }
];
