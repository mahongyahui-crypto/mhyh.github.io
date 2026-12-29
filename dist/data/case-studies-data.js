// Generated from reviewed project records.
export const CASE_RECORDS = [
  {
    id: 'wanji-erp',
    slug: 'wanji-erp',
    order: 1,
    number: 1,
    featured: false,
    featuredOrder: null,
    archiveCategory: 'B端系统',
    year: '2026',
    title: '企业级 ERP 视觉升级',
    subtitle: '存量覆盖 2000+ 企业客户的 PC 端核心经营系统，不动业务路径重构视觉与看板。',
    summary: '1 周内独立搭建 UI 设计基线并输出核心页面与典型框架范本，其余存量页面交由研发团队按基线复用落地。',
    cardSummary: '重构工作台、双环数据看板与库存列表体验。',
    background: '面向 2000+ 存量企业客户的 PC 端核心 ERP 界面老化，需在不改动熟悉操作路径的前提下完成视觉升级。',
    archiveRole: 'UI 设计师（1 周搭建基线并输出核心范本）',
    contribution: '重构首页工作台、双环库存看板与可折叠筛选列表，并设计老客户平滑切换引导方案交由研发复用落地。',
    thumbnail: 'assets/cases/wanji-erp/workbench-charts.webp?v=20261216-v59.88',
    thumbnailAlt: '企业级 ERP 库存双环数据看板缩略图',
    previewImage: 'assets/cases/wanji-erp/compare-after.webp?v=20261216-v59.88',
    previewImageAlt: '企业级 ERP 视觉升级后的核心工作台界面',
    category: 'ENTERPRISE ERP',
    type: 'ENTERPRISE ERP',
    role: 'UI 设计师（1 周搭建 UI 基线 + 核心范本输出；研发团队按基线复用）',
    scope: '工作台 · 数据看板 · 库存列表 · 升级引导',
    status: '已交付研发按基线落地（产品原有存量客户 2000+）',
    contentStatus: '',
    explicitMedia: true,
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#dce8f6', '#f0f5fb', '#cbdcf0'],
    ambient: '#7fa4d8',
    posterTheme: 'ribbon',
    imageKind: 'wide',
    heroImage: 'assets/cases/wanji-erp/cover.webp?v=20261216-v59.88',
    heroImageAlt: '企业级 ERP 系统改版后的工作台首页',
    heroCaption: '',
    poster: {
      src: 'assets/cases/wanji-erp/cover.webp?v=20261216-v59.88',
      alt: '企业级 ERP 系统改版后的工作台首页'
    },
    media: [
      {
        id: 'compare-home',
        beforeImage: 'assets/cases/wanji-erp/compare-before.webp?v=20261216-v59.88',
        afterImage: 'assets/cases/wanji-erp/compare-after.webp?v=20261216-v59.88',
        caption: ''
      },
      {
        id: 'workbench-charts',
        src: 'assets/cases/wanji-erp/workbench-charts.webp?v=20261216-v59.88',
        alt: '库存预警与在库在途双环形数据看板',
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
        description: '拖动滑块，对比顶栏降噪与指标层级变化。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '导航降噪',
                title: '浅色顶栏 + 胶囊激活态',
                text: '去深蓝压迫感，视觉重心回归数据，独立质检与维修入口。'
              },
              {
                tag: '指标重构',
                title: '15 项快捷入口 + 环比趋势卡',
                text: '统一入口图标，销售指标升级为加粗数值与环比趋势。'
              }
            ]
          },
          {
            type: 'compare',
            mediaId: 'compare-home'
          }
        ]
      },
      {
        id: 'data-viz',
        number: '03',
        title: '库存看板：从平铺数字到双环分布',
        description: '双环分布与语义预警，积压风险一眼定位。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '占比分布',
                title: '在库 / 在途蓝橙双环',
                text: '顶部总览成本，下方双环与明细呈现库存结构。'
              },
              {
                tag: '风险前置',
                title: '三类语义预警卡',
                text: '按风险等级分色提示，点击直达处理列表。'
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
        title: '库存列表：筛选展开与收起交互',
        description: '兼顾检索与大屏核对，支持一键折叠筛选。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '高频检索',
                title: '暖橙突出「串号极速查」',
                text: '在 12 项筛选中强化高频串号入口，减少搜寻。'
              },
              {
                tag: '大屏核对',
                title: '固定汇总带 + 一键折叠筛选',
                text: '汇总指标常驻，收起筛选后首屏行数近翻倍。'
              }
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
    featuredOrder: 4,
    archiveCategory: '设计系统',
    year: '2026',
    title: '设计系统与 AI Skill',
    subtitle: '把 14 个后台模块的视觉规范打包成 AI 与研发可直接调用的 UI Skill 工具包。',
    summary: '针对 14 个后台模块与 366 个页面，沉淀统一视觉基线、25 类常用组件与 5 套状态插画，并打包为 AI 可执行的 UI Skill。',
    cardSummary: '将 14 个后台模块的 Figma 规范与 25 类组件沉淀为可执行 UI Skill。',
    featuredSummary: '主导将 14 个后台模块的 Figma 视觉规范与 25 类组件沉淀为可执行 UI Skill，让设计与 AI、研发共用同一套规则。',
    background: '企业后台跨 14 个模块与 366 个页面长期迭代后样式分散，需要建立可跨设计与研发复用的统一视觉基线。',
    archiveRole: '主导设计规范制定、组件沉淀与 UI Skill 打包',
    contribution: '梳理配色字号、标准页面骨架、25 类高频组件与 5 套状态插画，输出 v2.2.0 规范与自动查错 Skill 包。',
    thumbnail: 'assets/cases/wanji-ui-skill/foundation-color-type.webp?v=20261216-v59.67',
    thumbnailAlt: '后台设计系统配色与字号规范缩略图',
    previewImage: 'assets/cases/wanji-ui-skill/shell-overview.webp?v=20261216-v59.89',
    previewImageAlt: '后台设计系统落地后的经营概览主界面',
    category: 'DESIGN SYSTEM',
    type: 'DESIGN SYSTEM',
    role: '主导规范制定与 UI Skill 打包',
    scope: '视觉基线 · 组件 · 状态插画 · Skill 包',
    status: 'v2.2.0 已落地',
    contentStatus: '',
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#e6def0', '#f2edf6', '#d6c9e8'],
    ambient: '#a589cc',
    posterTheme: 'orbit',
    imageKind: 'wide',
    heroImage: 'assets/cases/wanji-ui-skill/cover.webp?v=20261216-v59.89',
    heroImageAlt: '企业经营平台设计基线配色与基础规范',
    heroCaption: '',
    explicitMedia: true,
    poster: {
      src: 'assets/cases/wanji-ui-skill/poster-float.webp?v=20261225-v60.35',
      alt: '企业经营平台设计基线配色与真实后台页面总览'
    },
    posterMode: 'float',
    media: [
      {
        id: 'skill-architecture',
        src: 'assets/cases/wanji-ui-skill/skill-architecture.webp?v=20261216-v59.67',
        alt: '从 Figma 设计基线到 AI UI Skill 与前端自动查错的三步闭环图',
        caption: ''
      },
      {
        id: 'foundation-color-type',
        src: 'assets/cases/wanji-ui-skill/foundation-color-type.webp?v=20261216-v59.67',
        alt: '全站配色体系与六级字号排版规范',
        caption: ''
      },
      {
        id: 'foundation-spacing-shell',
        src: 'assets/cases/wanji-ui-skill/foundation-spacing-shell.webp?v=20261216-v59.67',
        alt: '间距圆角体系、后台框架尺寸与三大视觉原则',
        caption: ''
      },
      {
        id: 'shell-overview',
        src: 'assets/cases/wanji-ui-skill/shell-overview.webp?v=20261216-v59.89',
        alt: '企业经营管理平台标准页面范本（经营概览）',
        caption: ''
      },
      {
        id: 'components-inputs-nav',
        src: 'assets/cases/wanji-ui-skill/components-inputs-nav.webp?v=20261216-v59.67',
        alt: '按钮、输入框、表单控件与导航核心组件规范',
        caption: ''
      },
      {
        id: 'components-data-table',
        src: 'assets/cases/wanji-ui-skill/components-data-table.webp?v=20261216-v59.67',
        alt: '数据卡片、标签与高频表格核心组件规范',
        caption: ''
      },
      {
        id: 'status-illustrations',
        src: 'assets/cases/wanji-ui-skill/status-illustrations.webp?v=20261216-v59.67',
        alt: '全平台 5 套统一蓝白 3D 状态页插画',
        caption: ''
      }
    ],
    sections: [
      {
        id: 'background',
        number: '01',
        title: '为什么做成 AI Skill',
        description: '让规范不再吃灰，从源头对齐设计与研发。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / 痛点',
                title: '366 个页面样式难统一',
                text: '开发与 AI 写页面常出现色值、圆角与间距各写各的。'
              },
              {
                tag: '02 / 做法',
                title: '把规范打包为 AI Skill',
                text: '将颜色、组件与避坑规则结构化，AI 直接读取。'
              },
              {
                tag: '03 / 成果',
                title: '设计基线 + 自动验收',
                text: '配套前端主题配置与查错脚本，告别机械像素走查。'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'skill-architecture',
            hideCaption: true
          }
        ]
      },
      {
        id: 'foundations',
        number: '02',
        title: '视觉基线：配色与间距',
        description: '白底降噪、蓝色做动作、间距有规律。',
        blocks: [
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'color-type',
                label: '配色与字号',
                badge: '12 个基础色 · 6 级清晰字号',
                mediaId: 'foundation-color-type'
              },
              {
                id: 'spacing-shell',
                label: '间距与壳层',
                badge: '4px 倍数 · 6/8px 圆角 · 固定壳层',
                mediaId: 'foundation-spacing-shell'
              }
            ]
          }
        ]
      },
      {
        id: 'platform-shell',
        number: '03',
        title: '标准页面骨架',
        description: '统一 14 个模块导航，首屏留给核心数据。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '壳层统一',
                title: '固定顶栏、侧栏与面包屑',
                text: '跨模块切换时视觉位置与操作路径保持稳定一致。'
              },
              {
                tag: '首屏提效',
                title: '去掉冗余页面大标题',
                text: '用侧栏高亮与面包屑承接定位，为看板多腾一行空间。'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'shell-overview',
            hideCaption: true
          }
        ]
      },
      {
        id: 'components-states',
        number: '04',
        title: '组件库与状态插画',
        description: '25 类高频组件 + 5 套蓝白 3D 空态。',
        blocks: [
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'inputs-nav',
                label: '表单与导航',
                badge: '按钮 · 输入 · 筛选 · 标签页 · 分页',
                mediaId: 'components-inputs-nav'
              },
              {
                id: 'data-table',
                label: '数据与表格',
                badge: '浅灰表头 · 紧凑多字段核对',
                mediaId: 'components-data-table'
              },
              {
                id: 'status-art',
                label: '5 套状态插画',
                badge: '空数据 · 无结果 · 建设中 · 无权限 · 异常',
                mediaId: 'status-illustrations'
              }
            ]
          }
        ]
      },
      {
        id: 'workflows-ci',
        number: '05',
        title: '从 Figma 规范到 AI Skill 落地',
        description: '规范转为 Skill、主题 Token 与自动查错。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / AI 约束',
                title: '8 类页型 + 11 条规则',
                text: 'AI 自动读取规则，对齐壳层、色值与圆角。'
              },
              {
                tag: '02 / 前端复用',
                title: '统一主题 Token 配置',
                text: '沉淀配色与图表主题，研发直接引用不抄色值。'
              },
              {
                tag: '03 / 自动验收',
                title: '提交前脚本查错',
                text: '自动标出越界色值与圆角，减少机械走查。'
              }
            ]
          },
          {
            type: 'evidence',
            items: [
              {
                title: 'UI Skill 目录与规则结构（脱敏示例）',
                tag: 'SKILL STRUCTURE',
                code: `ui-design-skill/
├── SKILL.md            # 壳层、排版、11 条硬约束入口
├── tokens/
│   ├── theme-antd.ts   # 主色/中性色/圆角/字阶 Token
│   └── chart-theme.ts  # 看板图表色板与语义映射
├── templates/          # 8 类后台标准页型骨架说明
└── scripts/
    └── lint-tokens.mjs # 越界色值与圆角自动校验`
              },
              {
                title: '自动化走查规则摘要（脱敏示例）',
                tag: 'AUTO CHECK RULES',
                code: `[Rule 01] 禁止在页面内硬编码非基线 Hex 色值
[Rule 02] 卡片/容器圆角限定 6px / 8px，间距取 4px 倍数
[Rule 03] 列表页保留面包屑与侧栏高亮，不叠冗余大标题
[Rule 04] 表格与空态统一调用组件库状态插画（5 套）`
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
    "subtitle": "为连锁二手数码门店设计移动工作台，串联开店检查、顾客接待和经营分析。",
    "summary": "从 0 到 1 负责 App 的 UI/UX 与组件库，独立完成客流、考勤打卡和门店 SOP 的产品方案与交互设计。",
    "cardSummary": "0→1 独立搭建门店 App UI/UX、组件库及考勤、SOP 与客流交互方案。",
    "featuredSummary": "从 0 到 1 搭建门店移动端 UI/UX 与组件库，独立主导考勤打卡、门店 SOP 与客流管理的产品交互方案。",
    "background": "面向连锁二手数码门店的日常运营管理，将开店检查、员工考勤、顾客接待与门店经营看板整合至移动端。",
    "archiveRole": "独立主导 App UI/UX、组件库及考勤/SOP/客流方案",
    "contribution": "串联总部下发与门店执行的双端 SOP 闭环，构建角色分域工作台、排班考勤流与移动端组件规范。",
    "thumbnail": "assets/cases/wanji-app/sop-cross-device.webp?v=20261216-v59.91",
    "thumbnailAlt": "连锁门店管理 App 双端 SOP 协作界面缩略图",
    "previewImage": "assets/cases/wanji-app/analytics-showcase.webp?v=20261216-v59.91",
    "previewImageAlt": "连锁门店管理 App 经营分析与客流视图",
    "category": "MOBILE PRODUCT",
    "type": "MOBILE PRODUCT",
    "role": "独立负责 App 整体 UI/UX、组件库及移动端考勤/SOP/客流产品方案与交互；配合同事完成 PC 总部 SOP",
    "scope": "门店 App（考勤 · SOP · 客流 · 待办 · 进销存）与总部端 SOP",
    "status": "上述模块均已上线 · 历史使用规模约 10 家企业客户",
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
    "explicitMedia": true,
    "poster": {
      "src": "assets/cases/wanji-app/poster-float.webp?v=20261225-v60.34",
      "alt": "连锁门店管理 App 核心界面三联展示"
    },
    "posterMode": "float",
    "media": [
      {
        "id": "home-iteration",
        "src": "assets/cases/wanji-app/home-iteration.webp?v=20261216-v59.91",
        "alt": "首页工作台迭代过程：从早期红顶版演进至白底轻量化与业务分域上线版",
        "caption": ""
      },
      {
        "id": "home-todo-role",
        "src": "assets/cases/wanji-app/home-todo-role.webp?v=20261216-v59.91",
        "alt": "待办任务列表、执行频次筛选与店长角色权限管理视图",
        "caption": ""
      },
      {
        "id": "attendance-flow",
        "src": "assets/cases/wanji-app/attendance-flow.webp?v=20261216-v59.91",
        "alt": "考勤打卡多状态流转与管理者全店今日记录视图",
        "caption": ""
      },
      {
        "id": "sop-flow",
        "src": "assets/cases/wanji-app/sop-flow.webp?v=20261216-v59.91",
        "alt": "门店运营 SOP 任务总览、分步清单与总部示例图拍照核验",
        "caption": ""
      },
      {
        "id": "traffic-flow",
        "src": "assets/cases/wanji-app/traffic-flow.webp?v=20261216-v59.91",
        "alt": "客流接待记录多状态、客流登记关联销售单回填与变更解绑二次确认",
        "caption": ""
      },
      {
        "id": "inventory-flow",
        "src": "assets/cases/wanji-app/inventory-flow.webp?v=20261216-v59.91",
        "alt": "二手与新机库存列表、五维底栏筛选与超期库龄预警",
        "caption": ""
      },
      {
        "id": "pos-sale",
        "src": "assets/cases/wanji-app/pos-sale.webp?v=20261216-v59.91",
        "alt": "机器与配件组合出库、结算方式确认与出库成功回执",
        "caption": ""
      },
      {
        "id": "analytics-showcase",
        "src": "assets/cases/wanji-app/analytics-showcase.webp?v=20261216-v59.91",
        "alt": "门店业绩目标达成双环看板、经营总览与店员业绩排行",
        "caption": ""
      },
      {
        "id": "empty-states",
        "src": "assets/cases/wanji-app/empty-states.webp?v=20261216-v59.91",
        "alt": "覆盖进销存、客流、排班与消息的 16 套统一业务空状态插画组件",
        "caption": ""
      }
    ],
    "sections": [
      {
        "id": "home-workbench",
        "number": "01",
        "title": "总部与门店如何协作",
        "description": "工作台先回答今天做什么，再按岗位进业务。",
        "blocks": [
          {
            "type": "cards",
            "columns": 3,
            "items": [
              {
                "tag": "01 / 工作台",
                "title": "从首页进入日常业务",
                "text": "把常用功能和待处理任务放在首页，减少在菜单间来回查找。"
              },
              {
                "tag": "02 / 总部与门店",
                "title": "总部定标准，门店交凭证",
                "text": "总部按周期下发任务。门店员工各自执行，总部按门店查看结果。"
              },
              {
                "tag": "03 / 我的职责",
                "title": "从 0 到 1 设计 App",
                "text": "独立负责 UI/UX 与组件库，参与待办并协作总部 SOP。"
              }
            ]
          },
          {
            "type": "interactive-toggle",
            "states": [
              {
                "id": "home-iter",
                "label": "首页迭代过程",
                "badge": "早期红顶版 → 常用功能版 → V1.1 业务分域上线版",
                "mediaId": "home-iteration"
              },
              {
                "id": "todo-role",
                "label": "待办与角色权限",
                "badge": "待办任务层级 · 频次筛选抽屉 · 店长管理视角",
                "mediaId": "home-todo-role"
              }
            ]
          }
        ]
      },
      {
        "id": "store-sop",
        "number": "02",
        "title": "门店 SOP",
        "description": "独立负责移动端 SOP，明确每步标准与凭证。",
        "blocks": [
          {
            "type": "cards",
            "columns": 2,
            "items": [
              {
                "tag": "任务下发",
                "title": "总部配置，员工独立执行",
                "text": "按门店、角色和周期下发任务，每位员工分别提交。"
              },
              {
                "tag": "标准核验",
                "title": "示例与现场凭证对照",
                "text": "门店按步骤核对标准，总部按人检查提交记录。"
              }
            ]
          },
          {
            "type": "image",
            "mediaId": "sop-flow",
            "hideCaption": true
          }
        ]
      },
      {
        "id": "customer-traffic",
        "number": "03",
        "title": "客流管理",
        "description": "一次到店记一组客流，多项业务分开记录。",
        "blocks": [
          {
            "type": "cards",
            "columns": 2,
            "items": [
              {
                "tag": "接待口径",
                "title": "一组客流，多项业务",
                "text": "同一次到店只记一组客流，购买和回收分别记录结果。"
              },
              {
                "tag": "单据关联",
                "title": "选单回填、人工核对提交",
                "text": "未完成可存草稿；选单回填后由店员人工核对提交，不做隐式关联。"
              }
            ]
          },
          {
            "type": "image",
            "mediaId": "traffic-flow",
            "hideCaption": true
          }
        ]
      },
      {
        "id": "attendance-scheduling",
        "number": "04",
        "title": "考勤与待办",
        "description": "员工看个人记录，管理者按权限看门店。",
        "blocks": [
          {
            "type": "cards",
            "columns": 3,
            "items": [
              {
                "tag": "01 / 考勤",
                "title": "核对上下班时间",
                "text": "跨日工作时，保留可查的上下班记录。"
              },
              {
                "tag": "02 / 权限",
                "title": "按角色查看记录",
                "text": "员工核对个人记录，管理者查看门店考勤。"
              },
              {
                "tag": "03 / 待办",
                "title": "从任务直接进入执行",
                "text": "按频次和截止时间筛选，打开待办处理门店任务。"
              }
            ]
          },
          {
            "type": "interactive-toggle",
            "states": [
              {
                "id": "attendance",
                "label": "考勤状态总览",
                "badge": "上下班打卡 · 个人记录 · 门店考勤",
                "mediaId": "attendance-flow"
              },
              {
                "id": "todo-role",
                "label": "待办与角色权限",
                "badge": "待办任务层级 · 频次筛选抽屉 · 店长管理视角",
                "mediaId": "home-todo-role"
              }
            ]
          }
        ]
      },
      {
        "id": "product-and-system",
        "number": "05",
        "title": "设计系统与组件库",
        "description": "从 0 到 1 搭建组件库，统一跨业务交互。",
        "blocks": [
          {
            "type": "interactive-toggle",
            "states": [
              {
                "id": "inv",
                "label": "库存与库龄预警",
                "badge": "二手/新机列表 · 五维底栏筛选 · 超期预警",
                "mediaId": "inventory-flow"
              },
              {
                "id": "pos",
                "label": "销售开单与出库",
                "badge": "机器与配件同单出库 · 结算确认 · 成功回执",
                "mediaId": "pos-sale"
              },
              {
                "id": "perf",
                "label": "门店与店员业绩",
                "badge": "深色目标双环 · 经营总览 · 店员明细排行",
                "mediaId": "analytics-showcase"
              },
              {
                "id": "ds",
                "label": "业务空状态",
                "badge": "库存、客流和消息等场景的空状态设计",
                "mediaId": "empty-states"
              }
            ]
          }
        ]
      },
      {
        "id": "wanji-app-outcome",
        "title": "项目成果",
        "description": "已上线，历史使用规模约 10 家企业客户。",
        "blocks": [
          {
            "type": "text",
            "paragraphs": [
              "客流管理、门店 SOP、总部 SOP、考勤管理及待办模块均已上线。"
            ]
          }
        ],
        "number": "06"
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
    subtitle: '陕西超掌柜 PC 端餐饮后台从 0 到 1 设计与重构，覆盖工作台、数据、进销存与商品。',
    summary: '在陕西超掌柜科技有限公司任职期间（前期无产品经理），独立负责餐饮 SaaS 后台从 0 到 1 产品交互及后续改版重构，协同研发推进上线。',
    cardSummary: '从 0 到 1 搭建并主导改版：工作台、数据中心、进销存与商品管理。',
    background: '陕西超掌柜餐饮 SaaS 后台前期无专职产品经理，需从 0 到 1 搭建门店经营管理后台并支撑长期改版迭代。',
    archiveRole: '独立负责 0→1 产品方案、交互与 UI 及后续改版',
    contribution: '完成双视角可配置工作台、数据中心层级重构、耗材进销存全链路与商品原位编辑分步创建体验。',
    thumbnail: 'assets/cases/chaozhanggui-saas/wb-exec.webp',
    thumbnailAlt: '餐饮 SaaS 管理系统经营视角工作台缩略图',
    previewImage: 'assets/cases/chaozhanggui-saas/data-after.webp',
    previewImageAlt: '餐饮 SaaS 管理系统数据中心重构后界面',
    category: 'SAAS SYSTEM',
    type: 'SAAS SYSTEM',
    role: '独立负责从 0 到 1 产品方案、交互与 UI 及后续改版（前期无产品经理，协同研发落地）',
    scope: '可配置工作台 · 数据中心 · 进销存 · 商品管理',
    status: '从 0 到 1 上线并完成多轮改版迭代',
    published: true,
    detailReady: true,
    explicitMedia: true,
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
        src: 'assets/cases/chaozhanggui-saas/wb-exec.webp',
        alt: '工作台：经营决策视角（预约时间轴与三级库存预警）'
      },
      {
        id: 'wb-store',
        src: 'assets/cases/chaozhanggui-saas/wb-store.webp',
        alt: '工作台：门店执行视角（高频快捷入口与销售排行）'
      },
      {
        id: 'wb-detail-timeline',
        src: 'assets/cases/chaozhanggui-saas/wb-detail-timeline.webp',
        alt: '工作台局部：今日预约时间轴',
        caption: '今日预约时间轴 · 同屏查看时段与到店状态'
      },
      {
        id: 'wb-detail-alert',
        src: 'assets/cases/chaozhanggui-saas/wb-detail-alert.webp',
        alt: '工作台局部：三级库存预警卡片',
        caption: '三级库存预警 · 缺货、告急、补货分列前置'
      },
      {
        id: 'data-compare',
        beforeImage: 'assets/cases/chaozhanggui-saas/data-before.webp',
        afterImage: 'assets/cases/chaozhanggui-saas/data-after.webp',
        alt: '数据中心改版前与 V3.0 趋势仪表盘对比'
      },
      {
        id: 'inv-overview',
        src: 'assets/cases/chaozhanggui-saas/inv-overview.webp',
        alt: '进销存管理总览：库存指标、快捷操作与风险分级预警'
      },
      {
        id: 'inv-list',
        src: 'assets/cases/chaozhanggui-saas/inv-list.webp',
        alt: '耗材库存列表：组合筛选与渐进行展开关联商品消耗'
      },
      {
        id: 'inv-detail',
        src: 'assets/cases/chaozhanggui-saas/inv-detail.webp',
        alt: '耗材详情抽屉：库存概况、原位入出库报损与消耗记录',
        caption: '耗材详情抽屉 · 聚合概况、流水与原位操作'
      },
      {
        id: 'inv-in',
        src: 'assets/cases/chaozhanggui-saas/inv-in.webp',
        alt: '耗材入库抽屉：采购/退货/其他入库动态字段与双单位自动换算',
        caption: '动态入库抽屉 · 动态切换字段与双单位换算'
      },
      {
        id: 'prod-list',
        src: 'assets/cases/chaozhanggui-saas/prod-list.webp',
        alt: '商品列表管理：售卖状态体系与原位编辑'
      },
      {
        id: 'prod-form',
        src: 'assets/cases/chaozhanggui-saas/prod-form.webp',
        alt: '商品新建：4 步分步引导表单与多规格模板复用'
      }
    ],
    sections: [
      {
        id: 'workbench-dual-view',
        number: '01',
        title: '可配置工作台｜双视角布局与风险前置',
        description: '按角色拆分双视角，预约与预警前置首屏。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '01 双视角布局',
                title: '决策与执行按需切换',
                text: '经营视角看预约与预警；门店视角置顶桌台、订单等高频入口。'
              },
              {
                tag: '02 风险前置',
                title: '异常项直出首屏',
                text: '缺货预警与今日预约外露至工作台，减少跨菜单查找。'
              }
            ]
          },
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'exec-view',
                label: '经营决策视角',
                badge: '预约时间轴 · 快捷操作 · 分级预警',
                mediaId: 'wb-exec'
              },
              {
                id: 'store-view',
                label: '门店执行视角',
                badge: '高频入口 · 实时预约 · 销售排行',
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
        number: '02',
        title: '数据中心｜数据层级与可视化优化',
        description: '收敛高饱和色块，按总计—趋势—明细重组。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '01 视觉降噪',
                title: '色块收敛与多维趋势',
                text: '收敛彩色指标噪音，升级为本月与上月叠加趋势。'
              },
              {
                tag: '02 渐进披露',
                title: '分域指标按需下钻',
                text: '订单、会员、流量与顾客分块展示，点击详情再展开明细。'
              }
            ]
          },
          {
            type: 'compare',
            mediaId: 'data-compare'
          }
        ]
      },
      {
        id: 'inventory-lifecycle',
        number: '03',
        title: '进销存重构｜耗材生命周期管理',
        description: '串联预警、展开、详情与入库，形成闭环。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '01 渐进展开',
                title: '原位查看关联消耗',
                text: '列表保持简洁，点击单行原位展开菜品与 7 日消耗比例。'
              },
              {
                tag: '02 对象聚合',
                title: '抽屉原位入出库与换算',
                text: '详情抽屉聚合流水与入出库报损，支持双单位自动换算。'
              }
            ]
          },
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'inv-overview',
                label: '进销存总览与预警',
                badge: '库存指标 · 高频入口 · 分级预警',
                mediaId: 'inv-overview'
              },
              {
                id: 'inv-list',
                label: '耗材列表与渐进展开',
                badge: '组合筛选 · 原位展开消耗比例',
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
        id: 'product-management',
        number: '04',
        title: '商品管理｜原位编辑与分步创建',
        description: '支持列表原位改价，复杂建品拆为 4 步。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '01 原位编辑',
                title: '状态清晰，行内改价调库存',
                text: '统一售卖、下架与售罄状态，展开规格即可改价。'
              },
              {
                tag: '02 分步创建',
                title: '4 步引导与规格模板复用',
                text: '按基础、商品、销售、耗材分步录入，常用规格支持模板复用。'
              }
            ]
          },
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'prod-list',
                label: '商品列表与原位编辑',
                badge: '状态体系 · 原位修改 · 草稿与回收站',
                mediaId: 'prod-list'
              },
              {
                id: 'prod-form',
                label: '4 步分步创建表单',
                badge: '分步引导 · 规格模板 · 耗材绑定',
                mediaId: 'prod-form'
              }
            ]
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
    subtitle: '商家经营与消费者点餐双端协同设计',
    summary: '2022.05—2026.07 任超掌柜 UI 设计主管期间主导推进的餐饮双端小程序，覆盖桌台数签、商品耗材 BOM、营销会员与门店进销存。',
    cardSummary: '商家经营 + 消费者点餐双端协同 · 桌台数签 · 商品 BOM · 门店进销存。',
    background: '超掌柜餐饮 SaaS 的移动端核心载体，与 PC 端协同承接门店一线移动经营与顾客扫码点餐复购。',
    archiveRole: 'UI 设计主管（前期兼交互 · 后期带队交付）',
    contribution: '梳理双端业务闭环，主导桌台与拍照数签、商品耗材 BOM、优惠规则、门店进销存及团队评审走查（93 条 Figma 批注）。',
    thumbnail: 'assets/cases/yinshouke-miniprogram/thumbnail.webp?v=20261229-v67.4',
    thumbnailAlt: '银收客餐饮双端小程序封面：商家桌台管理、工作台复盘版与消费者扫码点餐',
    previewImage: 'assets/cases/yinshouke-miniprogram/02-merchant-ops.webp?v=20261229-v67.4',
    previewImageAlt: '银收客商家端核心经营场景：工作台、桌台管理与拍照数签',
    category: 'DUAL MINI PROGRAM',
    type: 'DUAL MINI PROGRAM',
    role: 'UI 设计主管（前期兼交互 · 后期带队交付）',
    scope: '商家端 · 消费者端 · 商品 BOM · 营销与进销存',
    status: '多轮迭代已上线 · 含 1 组未上线工作台复盘',
    published: true,
    detailReady: true,
    explicitMedia: true,
    palette: ['#eef2fb', '#f6f8fc', '#e2e9f8'],
    ambient: '#5c8df6',
    posterTheme: 'orbit',
    imageKind: 'wide',
    heroImage: 'assets/cases/yinshouke-miniprogram/hero-cover.webp?v=20261229-v67.4',
    heroImageAlt: '银收客餐饮双端小程序总览：桌台管理、商家工作台复盘版与消费者端扫码点餐',
    poster: {
      src: 'assets/cases/yinshouke-miniprogram/hero-cover.webp?v=20261229-v67.4',
      alt: '银收客餐饮双端小程序总览'
    },
    media: [
      {
        id: 'hero-cover',
        src: 'assets/cases/yinshouke-miniprogram/hero-cover.webp?v=20261229-v67.4',
        alt: '银收客餐饮双端小程序总览',
        caption: ''
      },
      {
        id: '02-merchant-ops',
        src: 'assets/cases/yinshouke-miniprogram/02-merchant-ops.webp?v=20261229-v67.4',
        alt: '商家端核心场景：工作台、桌台管理、代客下单与拍照数签',
        caption: ''
      },
      {
        id: '02-consumer-order',
        src: 'assets/cases/yinshouke-miniprogram/02-consumer-order.webp?v=20261229-v67.4',
        alt: '消费者端核心场景：扫码点餐、加菜下单与订单结算',
        caption: ''
      },
      {
        id: '03-mobile-prod',
        src: 'assets/cases/yinshouke-miniprogram/03-mobile-prod.webp?v=20261229-v67.4',
        alt: '商家端小程序商品管理与多规格耗材 BOM 绑定',
        caption: ''
      },
      {
        id: '04-marketing-a',
        src: 'assets/cases/yinshouke-miniprogram/04-marketing-a.webp?v=20261229-v67.4',
        alt: '营销中心、新客立减、阶梯满减、会员中心与储值充值',
        caption: ''
      },
      {
        id: '04-marketing-b',
        src: 'assets/cases/yinshouke-miniprogram/04-marketing-b.webp?v=20261229-v67.4',
        alt: '分销配置、分销中心、套餐助力与拼团特惠',
        caption: ''
      },
      {
        id: '05-mobile-inventory',
        src: 'assets/cases/yinshouke-miniprogram/05-mobile-inventory.webp?v=20261229-v67.4',
        alt: '商家端库存五步闭环：入库、出库、盘点、商品报损与库存记录',
        caption: ''
      },
      {
        id: 'workbench-compare',
        beforeImage: 'assets/cases/yinshouke-miniprogram/compare-before.webp?v=20261229-v67.4',
        afterImage: 'assets/cases/yinshouke-miniprogram/compare-after.webp?v=20261229-v67.4',
        alt: '商家工作台「历史原稿」与「现阶段复盘设计（未上线）」对比'
      }
    ],
    sections: [
      {
        id: 'dual-architecture',
        number: '01',
        title: '三端协同架构',
        description: 'PC 配规则，商家端做执行，消费者端做点餐复购。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '商家端小程序',
                title: '一线高频营运',
                text: '桌台管理 · 拍照数签 · 商品上下架 · 门店进销存'
              },
              {
                tag: '消费者端小程序',
                title: '堂食点餐与复购',
                text: '扫码点餐 · 加菜结算 · 会员储值 · 分销拼团'
              },
              {
                tag: '角色与交付',
                title: '从 0→1 到带队交付',
                text: '前期兼交互原型 · 后期带队走查（93 条 Figma 批注）'
              }
            ]
          }
        ]
      },
      {
        id: 'store-dining-scenes',
        number: '02',
        title: '双端核心场景',
        description: '商家前厅执行（含已上线拍照数签）与顾客扫码点餐闭环。',
        blocks: [
          {
            type: 'image',
            mediaId: '02-merchant-ops'
          },
          {
            type: 'image',
            mediaId: '02-consumer-order'
          }
        ]
      },
      {
        id: 'product-bom-model',
        number: '03',
        title: '商品与耗材 BOM',
        description: '支持四类餐饮商品，规格级耗材出单自动扣库存。',
        blocks: [
          {
            type: 'image',
            mediaId: '03-mobile-prod'
          }
        ]
      },
      {
        id: 'marketing-membership',
        number: '04',
        title: '营销与会员经营',
        description: '围绕新客转化、会员复购与用户推广串联双端优惠规则。',
        blocks: [
          {
            type: 'image',
            mediaId: '04-marketing-a'
          },
          {
            type: 'image',
            mediaId: '04-marketing-b'
          }
        ]
      },
      {
        id: 'mobile-inventory',
        number: '05',
        title: '门店移动进销存',
        description: '入库、出库、盘点、报损与记录五步账实闭环。',
        blocks: [
          {
            type: 'image',
            mediaId: '05-mobile-inventory'
          }
        ]
      },
      {
        id: 'delivery-and-redesign',
        number: '06',
        title: '商家工作台复盘',
        description: '历史上线原稿 vs 现阶段结构重构（未上线），聚焦信息层级与高频路径。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '历史设计 · 已上线原稿',
                title: '主次模糊、九宫格平铺',
                text: '营业额与退款并列，低频「退出登录」占用底部热区。'
              },
              {
                tag: '复盘设计 · 未上线',
                title: '前置异常与高频大卡',
                text: '突出净实收与待办告警，前置桌台/数签大卡，收敛低频入口。'
              }
            ]
          },
          {
            type: 'compare',
            mediaId: 'workbench-compare'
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
    featured: true,
    featuredOrder: 1,
    archiveCategory: 'App / 小程序',
    year: '2026',
    title: '万机小程序视觉升级',
    subtitle: '二手数码 B 端经营工具，从库存记录升级为日常经营与同行协作。',
    summary: '约一周独立完成小程序 UI/UX 改版与视觉组件库，12.18 一期上线。',
    cardSummary: '约一周独立重构经营首页、上下游分流与小程序设计体系。',
    featuredSummary: '约一周独立重构经营首页、上下游分流与小程序设计体系，在拓展经营入口的同时保持原有高频操作清晰。',
    background: '原有库存记录小程序向日常经营与同行协作升级，需在不打断商家高频操作的前提下承接新业务。',
    archiveRole: '独立 UI/UX 设计与小程序视觉组件库搭建',
    contribution: '重构首页经营数据层级与上下游分流路径，沉淀 14 色视觉基线、通用组件及 27 角色收敛海报模板。',
    thumbnail: 'assets/cases/wanji-miniprogram/home-final.webp',
    thumbnailAlt: '万机小程序首页工作台定稿缩略图',
    previewImage: 'assets/cases/wanji-miniprogram/plate-peer-core.webp?v=20261223-v60.10',
    previewImageAlt: '万机小程序同行上下游分流核心界面',
    category: 'MINI PROGRAM REDESIGN',
    type: 'MINI PROGRAM REDESIGN',
    role: '独立 UI/UX 设计 · 视觉体系',
    scope: '约一周 · 首页 / 上下游 / 设计体系 / 营销海报',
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
    heroImage: 'assets/cases/wanji-miniprogram/plate-hero.webp?v=20261223-v60.10',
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
        src: 'assets/cases/wanji-miniprogram/plate-peer-core.webp?v=20261223-v60.10',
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
        alt: '晒晒经营最终三态海报：出货掌柜（有销售）、货架守门员（只入库）、静音小掌柜（无进销）',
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
        description: '原有库存工具拓展经营与营销，保持高频操作清晰。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '产品规模 · 2026.12.22',
                title: '375 万+ 累计用户',
                text: '覆盖二手数码商家与门店的既有用户基数。'
              },
              {
                tag: '活跃快照 · 2026.11.30',
                title: '5.25 万 单日访问人数',
                text: '同日打开 13.82 万次、页面访问 85.22 万次。'
              }
            ]
          }
        ]
      },
      {
        id: 'home-refactor',
        number: '02',
        title: '首页工作台重构',
        description: '经营数据前置，高频出入库清晰分层。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 数据前置',
                title: '经营概况置顶',
                text: '销售、毛利、库存成本首屏直出。'
              },
              {
                tag: '02 高频突出',
                title: '大卡与图标分层',
                text: '录入与出库用大卡，其余用图标。'
              },
              {
                tag: '03 模块分组',
                title: '清晰区分业务',
                text: '机器管理、商城与上下游独立分组。'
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
        description: '从基础规范、通用组件、业务视觉到真实页面落地。',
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
        description: '加盟页聚焦信任；经营海报 27 种角色收敛为 1 套模板。',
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
                tag: '晒晒经营 · 27 → 1',
                title: '1 套模板适配 3 种状态',
                text: '兼顾包体与维护，动态切换角色数据（待发布）。'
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
    role: 'UI/UX 设计（基于产品原型完善交互与视觉交付）',
    scope: '线索大厅 · 订单五态 · 业务优化 · 组件库',
    status: '真实商业项目 · 已正式上线',
    published: true,
    detailReady: true,
    explicitMedia: true,
    palette: ['#fff6d6', '#fffdf5', '#f5e2a4'],
    ambient: '#e5b82a',
    posterTheme: 'orbit',
    imageKind: 'landscape',
    heroImage: 'assets/cases/recycling-order-app/01-hero-three-screens.webp?v=20261229-v67.5',
    heroImageAlt: '回收接单侠 2.0 核心界面：线索大厅、订单详情、发布求购/回收线索',
    media: [
      {
        id: 'hero-three-screens',
        src: 'assets/cases/recycling-order-app/01-hero-three-screens.webp?v=20261229-v67.5',
        alt: '回收接单侠 2.0 核心三界面：线索大厅、订单详情（待上门）、发布求购与回收线索',
        caption: ''
      },
      {
        id: 'order-lifecycle-5states',
        src: 'assets/cases/recycling-order-app/03-order-lifecycle-5states.webp?v=20261229-v67.5',
        alt: '同一订单详情页骨架在待接单、待联系、待上门、已成交、已取消五种状态下的横向对照',
        caption: ''
      },
      {
        id: 'order-exceptions',
        src: 'assets/cases/recycling-order-app/04-order-exceptions.webp?v=20261229-v67.5',
        alt: '代表性异常场景界面：联系/接单超时、电话未打通、线索已被他人接单',
        caption: ''
      },
      {
        id: 'decouple-stocking',
        src: 'assets/cases/recycling-order-app/05-decouple-stocking.webp?v=20261229-v67.5',
        alt: '成交与 ERP 入库解耦流程对比与已成交未入库、已成交已入库真实界面局部放大',
        caption: ''
      },
      {
        id: 'model-mismatch-verify',
        src: 'assets/cases/recycling-order-app/06-model-mismatch-verify.webp?v=20261229-v67.5',
        alt: '实际回收机型差异核对三步闭环：核对实际机型、差异二次确认弹窗、订单留存双型号记录',
        caption: ''
      },
      {
        id: 'visual-incentive-system',
        src: 'assets/cases/recycling-order-app/07-visual-incentive-system.webp?v=20261229-v67.5',
        alt: '金黄色经营激励视觉体系：APP 上线宣传弹窗、平台补贴券、品牌功能色与 AI 辅助生成的四态 3D 头部插画',
        caption: ''
      },
      {
        id: 'components-library',
        src: 'assets/cases/recycling-order-app/08-components-library.webp?v=20261229-v67.5',
        alt: 'Figma 业务组件库真实导出：订单卡片、客户信息模块、倒计时状态、费用与补贴结算、表单状态与按钮变体',
        caption: ''
      }
    ],
    sections: [
      {
        id: 'overview',
        number: '01',
        title: '交易全链路',
        description: '产品经理提供基础方案与原型，本人完善交互状态与视觉交付。',
        blocks: [
          {
            type: 'metrics',
            items: [
              {
                value: '2 天',
                label: '完整设计交付',
                note: '含交互完善、视觉设计、评审与定稿'
              },
              {
                value: '3,000+',
                label: '实际使用用户',
                note: '该新业务功能实际使用商家数（非原 APP 总用户）'
              },
              {
                value: '已上线',
                label: '真实商业项目',
                note: '面向二手数码商家的 B 端移动端线索交易'
              }
            ]
          },
          {
            type: 'flow',
            steps: [
              { step: '01', title: '线索发布', text: '商家自主定价录入' },
              { step: '02', title: '抢单 / 指派', text: '大厅抢单或限时指派' },
              { step: '03', title: '费用结算', text: '补贴券抵扣解锁信息' },
              { step: '04', title: '联系客户', text: '倒计时拨号与重拨' },
              { step: '05', title: '上门回收', text: '现场验机核对实机' },
              { step: '06', title: '确认成交', text: '机型差异二次确认' },
              { step: '07', title: '按需入库', text: '立即或详情后补入库' }
            ]
          }
        ]
      },
      {
        id: 'order-lifecycle',
        number: '02',
        title: '订单全生命周期设计',
        description: '一套统一订单详情骨架，按五种状态动态切换关键区域。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '动态区域 01',
                title: '状态头部与倒计时',
                text: '五态 3D 插画 + 接单/拨号倒计时，超时转红标提醒。'
              },
              {
                tag: '动态区域 02',
                title: '客户信息脱敏与解锁',
                text: '接单前隐藏手机号与地址，结算后解锁拨号与导航。'
              },
              {
                tag: '动态区域 03',
                title: '底部主操作随状态切换',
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
        title: '从交互设计到业务优化',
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
        title: '经营激励与视觉体系',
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
        description: '参考图约束 + 固定规范 + 组件复用收敛风格，2 天完成交付。',
        blocks: [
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
    featured: true,
    featuredOrder: 3,
    archiveCategory: 'B端系统',
    year: '2026',
    title: '客服工作台体验优化',
    subtitle: '面向 B2B 专属服务群的 PC 客服工作台重构，聚焦角色辨识、超时预警与接待提效。',
    summary: '面向 B2B 专属服务群的 PC 客服工作台重构，串联左右分栏消息流、SLA 预警、客户画像与共享快捷回复。',
    cardSummary: '独立完成 B2B 客服工作台体验重构、SLA 预警与高保真原型。',
    featuredSummary: '独立完成 B2B 专属服务群工作台体验重构与高保真原型，以角色分栏、SLA 预警与右侧上下文减少切换损耗。',
    background: '多客户并行接待场景下，原群聊面板信息混杂、超时风险难察觉，客服需频繁跨页查询客户资料。',
    archiveRole: '独立负责体验诊断、交互重构与高保真可交互原型',
    contribution: '建立全屏三栏工作台骨架，串联 SLA 实时预警、客户画像上下文面板、团队共享快捷回复与接待日报。',
    thumbnail: 'assets/cases/service-desk/focus-sla-profile.webp',
    thumbnailAlt: '客服工作台 SLA 预警与客户画像缩略图',
    previewImage: 'assets/cases/service-desk/compare-after.webp',
    previewImageAlt: 'B2B 客服工作台体验优化后三栏联动界面',
    category: 'PRODUCT & UX DESIGN',
    type: 'B2B WORKBENCH',
    role: '独立负责体验方案、交互设计与高保真原型',
    scope: '服务接待 · 客户画像 · 快捷回复 · 接待日报',
    status: '已上线（附可交互原型）',
    published: true,
    detailReady: true,
    explicitMedia: true,
    palette: ['#e6eef9', '#f3f7fc', '#d5e4f7'],
    ambient: '#7fa4d8',
    posterTheme: 'orbit',
    imageKind: 'wide',
    heroImage: 'assets/cases/service-desk/hero-workbench.webp',
    heroImageAlt: '企业经营管理平台客服工作台体验优化后主界面',
    poster: {
      src: 'assets/cases/service-desk/poster-float.webp?v=20261225-v60.35',
      alt: '客服工作台体验优化主界面与客户画像特写'
    },
    posterMode: 'float',
    media: [
      {
        id: 'hero-workbench',
        src: 'assets/cases/service-desk/hero-workbench.webp',
        alt: '服务接待工作台（改造后）'
      },
      {
        id: 'compare-layout',
        beforeImage: 'assets/cases/service-desk/compare-before.webp',
        afterImage: 'assets/cases/service-desk/compare-after.webp',
        alt: '客服工作台改版前与体验优化版对比'
      },
      {
        id: 'focus-sla-profile',
        src: 'assets/cases/service-desk/focus-sla-profile.webp',
        alt: 'SLA 实时预警条、优先级队列与右侧客户画像特写'
      },
      {
        id: 'focus-customer-info',
        src: 'assets/cases/service-desk/focus-customer-info.webp',
        alt: '右侧三栏上下文面板：服务记录、客户资料与群成员分组'
      },
      {
        id: 'focus-quick-reply',
        src: 'assets/cases/service-desk/focus-quick-reply.webp',
        alt: '单群自动回复开关、输入区与团队共享快捷回复特写'
      },
      {
        id: 'focus-daily-issues',
        src: 'assets/cases/service-desk/focus-daily-issues.webp',
        alt: '接待日报与团队首响复盘'
      }
    ],
    sections: [
      {
        id: 'before-after',
        number: '01',
        title: '改版前后对比',
        description: '独立全屏专职工作台，释放对话与列表空间。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / 辨识',
                title: '左右分栏 + 身份色',
                text: '一眼区分客户、客服与技术消息。'
              },
              {
                tag: '02 / 控险',
                title: 'SLA 预警 + 定位首问',
                text: '按等待时长预警，一键直达未回复提问。'
              },
              {
                tag: '03 / 提效',
                title: '右侧资料 + 共享话术',
                text: '同屏查看客户档案，减少切屏与重复输入。'
              }
            ]
          },
          {
            type: 'compare',
            mediaId: 'compare-layout'
          }
        ]
      },
      {
        id: 'focused-modules',
        number: '02',
        title: '关键模块特写',
        description: '聚焦超时预警、客户资料、快捷回复与日报。',
        blocks: [
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'sla-profile',
                label: 'SLA 预警与客户画像',
                badge: '超时色阶 · 客户画像 · 定位提问',
                mediaId: 'focus-sla-profile'
              },
              {
                id: 'customer-info',
                label: '客户资料与群成员',
                badge: '服务记录 · 权益与分层 · 群成员角色',
                mediaId: 'focus-customer-info'
              },
              {
                id: 'quick-reply',
                label: '快捷回复与自动回执',
                badge: '单群自动回复 · 共享话术图文预览',
                mediaId: 'focus-quick-reply'
              },
              {
                id: 'daily-report',
                label: '接待日报复盘',
                badge: '每日首响统计 · 问题分布 · 首问原文',
                mediaId: 'focus-daily-issues'
              }
            ]
          }
        ]
      },
      {
        id: 'live-prototype',
        number: '03',
        title: '高保真可交互原型',
        description: '打开脱敏桌面原型，体验全流程接待交互。',
        blocks: [
          {
            type: 'embed',
            mode: 'launch',
            eyebrow: 'INTERACTIVE PROTOTYPE · DESKTOP FULL VIEW',
            title: 'B2B 客服工作台 · 可交互演示',
            note: '已脱敏桌面端原型，可直接点击体验全流程。',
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
    featuredOrder: 2,
    archiveCategory: '交易平台',
    year: '2026',
    title: '小小法庭体验设计',
    subtitle: '面向二手数码交易售后争议，设计买家、卖家与同行法官的多角色裁决体验。',
    summary: '约一周完成三方案件详情骨架、法官盲投交互、四级成长权益与 3D 手机法官 IP 视觉，已正式上线。',
    cardSummary: '统一三角色案件详情骨架，打造盲投防误触交互与 3D 手机法官 IP。',
    featuredSummary: '用一套动态详情骨架统一三方视角，结合盲投防误触交互与 3D 手机法官 IP 建立同行裁决信任感。',
    background: '二手数码平台买卖双方发生售后争议时，引入 7 位同行评判员介入裁决，降低客服人工仲裁压力。',
    archiveRole: 'UI/UX 体验设计与 3D 手机法官 IP 视觉创意',
    contribution: '统一买家、卖家与同行法官的案件详情结构，设计证据对照、盲投确认及四级法官成长权益体系。',
    thumbnail: 'assets/cases/xiao-fa-ting/plate-role-compare.webp?v=20261225-v60.26',
    thumbnailAlt: '小小法庭买家卖家与同行法官三方视角缩略图',
    previewImage: 'assets/cases/xiao-fa-ting/plate-judge-sequence.webp?v=20261225-v60.26',
    previewImageAlt: '小小法庭同行盲投判断与裁决流程界面',
    category: 'PEER DISPUTE RESOLUTION',
    type: 'PEER DISPUTE RESOLUTION',
    role: 'UI/UX 设计 · 3D 手机法官 IP 创意',
    scope: '约一周 · 三角色详情 / 投票交互 / 等级权益',
    status: '2026.08 已上线（日常约 20 条/日）',
    contentStatus: '',
    explicitMedia: true,
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#f8e6e2', '#fdf7f5', '#edd5cf'],
    ambient: '#cf8f87',
    posterTheme: 'ribbon',
    imageKind: 'wide',
    heroImage: 'assets/cases/xiao-fa-ting/plate-hero.webp?v=20261225-v60.26',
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
        src: 'assets/cases/xiao-fa-ting/plate-role-compare.webp?v=20261225-v60.26',
        alt: '买家、卖家与同行法官三方视角对照',
        caption: ''
      },
      {
        id: 'stage-zoom',
        src: 'assets/cases/xiao-fa-ting/plate-stage-zoom.webp?v=20261225-v60.26',
        alt: '补证、投票中与结案 VS 三阶段特写',
        caption: ''
      },
      {
        id: 'judge-sequence',
        src: 'assets/cases/xiao-fa-ting/plate-judge-sequence.webp?v=20261225-v60.26',
        alt: '法官投前盲投、弹窗确认、投后解锁与结案四步时序',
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
        description: '客服难鉴定二手数码机况，引入认证同行裁决。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '传统客服',
                title: '鉴定难、易质疑',
                text: '缺乏成色与拆修判断能力。'
              },
              {
                tag: '同行评理',
                title: '7 人盲审终局',
                text: '卖家拒绝两次触发，系统执行。'
              }
            ]
          }
        ]
      },
      {
        id: 'business-flow',
        number: '02',
        title: '把复杂纠纷变成清晰流程',
        description: '限时规则串联主路径、超时判败与唯一申诉。',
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
        description: '统一事实载体，按角色 × 阶段动态切换局部。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '身份盲审',
                title: '我方/对方 vs 匿名',
                text: '法官投前隐藏双方店名。'
              },
              {
                tag: '进度槽位',
                title: '进度与 VS 切换',
                text: '投票显总进度，结案显红蓝 VS。'
              },
              {
                tag: '底部权限',
                title: '操作栏按阶段互斥',
                text: '举证、撤销、申诉与投票分离。'
              }
            ]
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
        description: '按判案顺序分层，先盲投、锁定后再解锁意见。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '认知顺序',
                title: '争议 → 机器 → 证据',
                text: '置顶成色与 IMEI，时间轴看交锋。'
              },
              {
                tag: '双色阵营',
                title: '橙红买家 · 蓝卖家',
                text: '标签、按钮与 VS 票条全程一致。'
              },
              {
                tag: '两步确认',
                title: '选立场 + 理由提交',
                text: '弹窗防误触，投完锁定并解意见。'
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
        description: '3D 法官 IP 仅用于激励场景，纠纷页保持冷静。',
        blocks: [
          {
            type: 'custom-visual',
            id: 'xft-ip-showcase'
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
        description: '已上线（约 20 条/日）；以下三项为后续设想。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '后续设想 · 未上线',
                title: '举证动态指引',
                text: '按争议提示关键凭证并关联存证。'
              },
              {
                tag: '后续设想 · 未上线',
                title: '4:3 分歧与回避',
                text: '高分歧案不扣分，补回避换单。'
              },
              {
                tag: '后续设想 · 未上线',
                title: '脱敏共识与回执',
                text: '给双方判责摘要与结案执行回执。'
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
    featured: false,
    featuredOrder: null,
    archiveCategory: 'B端系统',
    year: '2026.12',
    title: 'AI 协作与任务调度平台',
    subtitle: '让多个 AI 形成可调度、可验收、可追溯的工作闭环。',
    summary: '让多个 AI 形成可调度、可验收、可追溯的工作闭环。',
    cardSummary: '个人项目：独立定义多 AI 调度、交叉验收与同单返工闭环，当天搭建并投入个人工作。',
    background: '日常同时使用 Gemini、Antigravity、Codex、ChatGPT 与 Figma AI，重复传指令、进度黑盒、验收无标准与返工断层。',
    archiveRole: '个人项目 · 产品设计 / UI·UX / AI 协作开发 · 2026.12',
    contribution: '独立提出产品构想、八条工单流转规则、交叉验收与同单返工折叠机制，由 AI 辅助实现并在真实任务中持续迭代。',
    thumbnail: 'assets/cases/ai-ticket-platform/01-group-chat-hero.webp?v=20261229-v66.7',
    thumbnailAlt: 'AI 协作与任务调度平台群聊主界面（已脱敏）',
    previewImage: 'assets/cases/ai-ticket-platform/03-task-board-real.webp?v=20261229-v66.7',
    previewImageAlt: 'AI 协作与任务调度平台任务管理与五阶段流转界面（已脱敏）',
    category: 'AI WORKFLOW & ORCHESTRATION',
    type: 'AI WORKFLOW & ORCHESTRATION',
    role: '产品设计 / UI·UX / AI 协作开发（独立定义产品与规则，AI 辅助实现）',
    scope: '个人项目 · 2026.12 · 群聊 / 任务 / 我的 AI',
    status: '已投入个人实际工作使用，持续迭代中',
    contentStatus: '',
    explicitMedia: true,
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#ffffff', '#fafafa', '#f0f0ee'],
    ambient: '#888884',
    posterTheme: 'ribbon',
    imageKind: 'wide',
    heroImage: 'assets/cases/ai-ticket-platform/01-group-chat-hero.webp?v=20261229-v66.7',
    heroImageAlt: 'AI 协作与任务调度平台真实群聊主界面（已脱敏），展示成员角色分工、执行反馈与任务卡',
    heroCaption: '真实群聊主界面（已脱敏）：在一个入口完成派单、AI 执行反馈、任务卡沉淀与验收状态同步。',
    media: [
      {
        id: 'group-chat-hero',
        src: 'assets/cases/ai-ticket-platform/01-group-chat-hero.webp?v=20261229-v66.7',
        alt: 'AI 协作与任务调度平台真实群聊主界面（已脱敏）',
        caption: '群聊主界面：统一收口指令、AI 执行反馈与任务卡片'
      },
      {
        id: 'initial-idea',
        src: 'assets/cases/ai-ticket-platform/02-initial-idea.webp?v=20261229-v66.7',
        alt: '原始对话真实截图：最初提出将电脑里的多个 AI 集合到一个统一入口管理',
        caption: '真实起点记录：最初提出把电脑里的多个 AI 集合到一个入口，初版却只能复制粘贴指令'
      },
      {
        id: 'task-board',
        src: 'assets/cases/ai-ticket-platform/03-task-board-real.webp?v=20261229-v66.7',
        alt: '真实任务管理界面（已脱敏），展示五阶段工单统计、执行人、可验证子任务与返工历史',
        caption: '任务：集中追踪五阶段进度、执行人、可验证子任务与返工历史'
      },
      {
        id: 'my-ai-config',
        src: 'assets/cases/ai-ticket-platform/04-my-ai-config-real.webp?v=20261229-v66.7',
        alt: '真实我的 AI 配置界面（已脱敏），展示成员角色分工与在手任务数',
        caption: '我的 AI：按日常使用定义成员与职责，角色分工可随任务灵活调整'
      },
      {
        id: 'rework-real',
        src: 'assets/cases/ai-ticket-platform/05-rework-real.webp?v=20261229-v66.7',
        alt: '真实多轮返工工单截图：一键代理宣传策划 Figma 修改在同一工单内沉淀六轮返工与重开记录',
        caption: '真实多轮返工记录（一键代理宣传策划 Figma 修改）：6 轮返工与重开全部保留在同一单内'
      },
      {
        id: 'evidence-eight-rules',
        src: 'assets/cases/ai-ticket-platform/06-evidence-eight-rules.webp?v=20261229-v66.7',
        alt: '原始对话真实截图：雅卉独立提出固定五阶段主流程与八条工单流转规则',
        caption: '过程证据 01：独立提出固定五阶段与八条工单流转规则（核心产品定义）'
      },
      {
        id: 'evidence-reject-copy',
        src: 'assets/cases/ai-ticket-platform/07-evidence-reject-copy.webp?v=20261229-v66.7',
        alt: '原始对话真实截图：否决仅复制指令的初版方案，提出直接操控已有 AI 工具',
        caption: '过程证据 02：否决仅复制粘贴的初版方案，提出借助电脑控制实际调度'
      },
      {
        id: 'evidence-same-ticket',
        src: 'assets/cases/ai-ticket-platform/08-evidence-same-ticket.webp?v=20261229-v66.7',
        alt: '原始对话真实截图：提出同一问题合并回原工单处理并按轮次编号记录',
        caption: '过程证据 03：确立同一问题回原工单修改，不拆新单并保留每轮编号'
      },
      {
        id: 'evidence-history-structure',
        src: 'assets/cases/ai-ticket-platform/09-evidence-history-structure.webp?v=20261229-v66.7',
        alt: '原始对话真实截图：定义返工记录结构，每轮清晰呈现原因、状态与流转环节',
        caption: '过程证据 04：定义单行返工记录结构，明确每轮原因、状态与流转节点'
      },
      {
        id: 'evidence-rework-collapse',
        src: 'assets/cases/ai-ticket-platform/10-evidence-rework-collapse.webp?v=20261229-v66.7',
        alt: '原始对话真实截图：提出历史记录默认折叠、按需展开机制',
        caption: '过程证据 05：补充历史记录默认收起机制，兼顾完整留痕与阅读清爽'
      },
      {
        id: 'auth-limitation',
        src: 'assets/cases/ai-ticket-platform/11-auth-limitation-real.webp?v=20261229-v66.7',
        alt: '已脱敏真实授权与任务界面，左侧显示高频 Computer control 电脑控制批准记录',
        caption: '现实约束记录（已脱敏）：依赖电脑控制带来高频授权弹窗，中断后仍需手动恢复'
      }
    ],
    sections: [
      {
        id: 'why',
        number: '01',
        title: '为什么做：一个入口，管理多个 AI',
        description: '电脑里有 Gemini、Codex、ChatGPT、Antigravity，各干各的，协作靠复制粘贴。',
        blocks: [
          {
            type: 'image',
            mediaId: 'initial-idea'
          }
        ]
      },
      {
        id: 'architecture',
        number: '02',
        title: '产品架构：沟通、任务与角色',
        description: '群聊收口指令，任务管进度历史，我的 AI 配成员职责。',
        blocks: [
          {
            type: 'gallery',
            mediaIds: ['task-board', 'my-ai-config']
          }
        ]
      },
      {
        id: 'decisions',
        number: '03',
        title: '核心设计：让 AI 交付变得可控',
        description: '方案与取舍合一，聚焦本人独立定义的四项交付机制。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '01 五阶段流转',
                title: '固定五阶段，细化「进行中」',
                text: '派单 → 执行 → 技术验收 → 人工验收 → 完成；明确卡点与责任人，返工退回执行而不无限拉长主流程。'
              },
              {
                tag: '02 执行验收分离',
                title: 'AI 做完不等于做对',
                text: '由另一 AI 独立做技术检查，设计类默认停人工确认；简单低风险改动可按配置免人工验收，仍须过技术检查。'
              },
              {
                tag: '03 同工单返工追溯',
                title: '原单合并留痕，历史默认折叠',
                text: '同一问题继续在原单内处理，每轮记录原因、要求与验收结论；已完成任务允许重开，历史按需展开不干扰阅读。'
              },
              {
                tag: '04 真实进度与异常',
                title: '不虚构百分比，五类异常分治',
                text: '按可验证子任务算进度，算不出只显示「执行中」；离线、额度耗尽、等待授权、失败、超时各自独立呈现。'
              }
            ]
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
        title: '设计过程：从想法到可用产品',
        description: '跳过传统 PRD，由本人提出规则并在真实任务中迭代收敛。',
        blocks: [
          {
            type: 'flow',
            steps: [
              {
                step: '01',
                title: '否定复制指令初版',
                text: '否决仅能生成指令手动复制的初版方案，提出借助电脑控制直接调度已有 AI 工具。'
              },
              {
                step: '02',
                title: '独立提出八条规则',
                text: '一次性定义固定五阶段、交叉验收、人工确认、可验证子任务进度、五类异常与任务重开规则。'
              },
              {
                step: '03',
                title: '完善返工记录折叠',
                text: '将多次修改收敛在同一工单内按轮次留痕，并补充历史默认收起机制保持视图简洁。'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'evidence-eight-rules'
          },
          {
            type: 'gallery',
            mediaIds: ['evidence-reject-copy', 'evidence-same-ticket']
          },
          {
            type: 'gallery',
            mediaIds: ['evidence-history-structure', 'evidence-rework-collapse']
          }
        ]
      },
      {
        id: 'outcomes',
        number: '05',
        title: '实际成果：当天搭建，当天使用',
        description: '上午搭出可用版本、下午投入个人工作，不虚构效率数据。',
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
                title: '减少切换成本，不虚构数据',
                text: '切实减少了软件切换与重复指令传递，任务进度与返工更清晰；现阶段仅限短期个人体验，暂无长期统计或量化效率数据。'
              }
            ]
          }
        ]
      },
      {
        id: 'reflection',
        number: '06',
        title: '项目复盘：自动化不等于失去控制',
        description: '优先服务个人效率，严格区分已实现能力与后续方向。',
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
                text: '1）依赖电脑控制需频繁批准授权；2）任务中断后仍需手动恢复（曾尝试自动恢复但尚未完全实现）；3）首屏群聊可见「@Codex 卡在哪里了？」会被误判为新工单。'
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
  }
];
