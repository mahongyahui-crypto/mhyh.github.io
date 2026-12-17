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
        title: '项目背景与提效方式',
        description: '服务 2000+ 企业客户，不动业务习惯，用设计基线撬动整站提效。',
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
        description: '拖动滑块，直观对比顶栏降噪、快捷入口与销售卡片层级变化。',
        blocks: [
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
        description: '把零散数字格升级为双环分布与语义预警卡，积压风险一眼定位。',
        blocks: [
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
        description: '兼顾精准检索与大屏核对，点击右上角「收起 / 展开」实时体验。',
        blocks: [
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
          },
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
          }
        ]
      },
      {
        id: 'rollout-guide',
        number: '05',
        title: '平滑过渡：降低老客户切换阻力',
        description: '以「焕新弹窗 + 返回旧版引导」兜底灰度上线，点击蓝色按钮体验。',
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
    subtitle: '把 14 个后台模块的视觉规范打包成 AI 与研发可直接调用的 UI Skill 工具包。',
    summary: '针对 14 个后台模块与 366 个页面，沉淀统一视觉基线、25 类常用组件与 5 套状态插画，并打包为 AI 可执行的 UI Skill。',
    cardSummary: '把后台设计规范打包成 AI 与研发直接可用的工具包。',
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
      src: 'assets/cases/wanji-ui-skill/cover.webp?v=20261216-v59.89',
      alt: '企业经营平台设计基线配色与基础规范'
    },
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
        description: '坚持「白底降噪、蓝色做动作、间距有规律」。',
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
        description: '统一 14 个模块导航，把首屏留给核心数据。',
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
        description: '25 类高频组件 + 5 套蓝白 3D 空态，开箱即用。',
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
        title: '研发与 AI 落地闭环',
        description: '出图有模板、开发有主题、验收可自动查错。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / AI 辅助',
                title: '8 类页型 + 11 条规则',
                text: 'AI 生成页面自动对齐颜色、字号与布局，减少返工。'
              },
              {
                tag: '02 / 前端复用',
                title: '一键引入主题配置',
                text: '直接交付配色与图表主题，不再逐项手工核对色值。'
              },
              {
                tag: '03 / 自动走查',
                title: '提交前脚本自动查错',
                text: '自动标出越界色值与圆角，把精力留给核心体验。'
              }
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
    title: '连锁门店管理 App',
    subtitle: '从 0 到 1 负责二手数码连锁门店移动经营工具的 UI/UX 与组件库建设，独立主导打卡考勤、门店 SOP 与客流管理交互原型。',
    summary: '面向二手数码连锁门店，从 0 到 1 主导 UI/UX 与 352 个主组件建设，独立完成打卡考勤、门店 SOP 与客流管理原型及交互设计。',
    cardSummary: '0→1 连锁门店 App：独立主导打卡、SOP、客流交互及组件库。',
    category: 'MOBILE PRODUCT',
    type: 'MOBILE PRODUCT',
    role: '0→1 独立 UI/UX · 独立主导打卡、SOP 与客流交互原型',
    scope: '首页待办与权限 · 考勤排班 · 门店 SOP · 客流 · 进销存 · 组件库',
    status: '已上线运营 · 服务约 10 家企业客户',
    contentStatus: '',
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#dcebe6', '#edf3ed', '#cdd8d3'],
    ambient: '#7eb09d',
    posterTheme: 'ribbon',
    imageKind: 'wide',
    heroImage: 'assets/cases/wanji-app/cover.webp?v=20261216-v59.91',
    heroImageAlt: '连锁门店管理 App 核心界面：门店运营 SOP、工作台首页与门店业绩看板',
    heroCaption: '',
    explicitMedia: true,
    poster: {
      src: 'assets/cases/wanji-app/cover.webp?v=20261216-v59.91',
      alt: '连锁门店管理 App 核心界面三联展示'
    },
    media: [
      {
        id: 'home-iteration',
        src: 'assets/cases/wanji-app/home-iteration.webp?v=20261216-v59.91',
        alt: '首页工作台迭代过程：从早期红顶版演进至白底轻量化与业务分域上线版',
        caption: ''
      },
      {
        id: 'home-todo-role',
        src: 'assets/cases/wanji-app/home-todo-role.webp?v=20261216-v59.91',
        alt: '待办任务列表、执行频次筛选与店长角色权限管理视图',
        caption: ''
      },
      {
        id: 'attendance-flow',
        src: 'assets/cases/wanji-app/attendance-flow.webp?v=20261216-v59.91',
        alt: '考勤打卡多状态流转与管理者全店今日记录视图',
        caption: ''
      },
      {
        id: 'scheduling-flow',
        src: 'assets/cases/wanji-app/scheduling-flow.webp?v=20261216-v59.91',
        alt: '门店日周月排班、发布前冲突自动拦截与员工换班审批',
        caption: ''
      },
      {
        id: 'sop-flow',
        src: 'assets/cases/wanji-app/sop-flow.webp?v=20261216-v59.91',
        alt: '门店运营 SOP 任务总览、分步清单与总部示例图拍照核验',
        caption: ''
      },
      {
        id: 'traffic-flow',
        src: 'assets/cases/wanji-app/traffic-flow.webp?v=20261216-v59.91',
        alt: '客流接待记录多状态、客流登记关联销售单回填与变更解绑二次确认',
        caption: ''
      },
      {
        id: 'inventory-flow',
        src: 'assets/cases/wanji-app/inventory-flow.webp?v=20261216-v59.91',
        alt: '二手与新机库存列表、五维底栏筛选与超期库龄预警',
        caption: ''
      },
      {
        id: 'pos-sale',
        src: 'assets/cases/wanji-app/pos-sale.webp?v=20261216-v59.91',
        alt: '机器与配件组合出库、结算方式确认与出库成功回执',
        caption: ''
      },
      {
        id: 'analytics-showcase',
        src: 'assets/cases/wanji-app/analytics-showcase.webp?v=20261216-v59.91',
        alt: '门店业绩目标达成双环看板、经营总览与店员业绩排行',
        caption: ''
      },
      {
        id: 'empty-states',
        src: 'assets/cases/wanji-app/empty-states.webp?v=20261216-v59.91',
        alt: '覆盖进销存、客流、排班与消息的 16 套统一业务空状态插画组件',
        caption: ''
      }
    ],
    sections: [
      {
        id: 'home-workbench',
        number: '01',
        title: '首页工作台：迭代、待办与权限',
        description: '从红底旧版迭代至白底分域，梳理高频入口、待办与岗位权限。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / 视觉迭代',
                title: '红顶降噪 → 浅灰白卡',
                text: '去掉早期红顶压迫感，按供应链与采销域重排入口。'
              },
              {
                tag: '02 / 待办管理',
                title: '首屏直出 + 多维筛选',
                text: '待办按紧迫度透出，进列表支持频次与截止日筛选。'
              },
              {
                tag: '03 / 角色权限',
                title: '按岗位差异化呈现',
                text: '区分店长与店员视角，动态控制门店切换与管理入口。'
              }
            ]
          },
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'home-iter',
                label: '首页迭代过程',
                badge: '早期红顶版 → 常用功能版 → V1.1 业务分域上线版',
                mediaId: 'home-iteration'
              },
              {
                id: 'todo-role',
                label: '待办与角色权限',
                badge: '待办任务层级 · 频次筛选抽屉 · 店长管理视角',
                mediaId: 'home-todo-role'
              }
            ]
          }
        ]
      },
      {
        id: 'attendance-scheduling',
        number: '02',
        title: '打卡考勤与排班（独立交互）',
        description: '独立设计排班规则、打卡状态机与管理者视图，兼顾多角色场景。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / 打卡状态',
                title: '定位校验 + 异常防呆',
                text: '完整覆盖待打卡、已完成、防误触确认与异常状态。'
              },
              {
                tag: '02 / 权限分层',
                title: '员工月历 vs 店长全店',
                text: '店员查个人记录与换班，管理者看全店考勤并导出。'
              },
              {
                tag: '03 / 排班校验',
                title: '发布前自动冲突拦截',
                text: '自动识别请假冲突，未处理前拦截整批排班发布。'
              }
            ]
          },
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'attendance',
                label: '考勤打卡全状态',
                badge: '上班打卡 · 今日已完成 · 店长全店记录与导出',
                mediaId: 'attendance-flow'
              },
              {
                id: 'scheduling',
                label: '排班与换班审批',
                badge: '全店日周月视图 · 冲突自动拦截 · 换班审批流',
                mediaId: 'scheduling-flow'
              }
            ]
          }
        ]
      },
      {
        id: 'store-sop',
        number: '03',
        title: '门店 SOP（独立交互）',
        description: '总部制定标准作业流程，门店员工按步核验并提交闭环。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '进度可视化',
                title: '待完成 · 到期 · 逾期 + 本周进度',
                text: '顶部状态卡直出临期与逾期风险，门店每日执行一目了然。'
              },
              {
                tag: '标准落地',
                title: '总部正确示例图 + 现场拍照核验',
                text: '每步附示范图与拍照上传入口，支持暂存进度与分步提交。'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'sop-flow',
            hideCaption: true
          }
        ]
      },
      {
        id: 'customer-traffic',
        number: '04',
        title: '客流管理（独立原型到高保真）',
        description: '独立完成产品原型与交互方案，打通到店登记与销售单关联。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '全状态沉淀',
                title: '多业务登记 + 成交状态分层',
                text: '支持二手机、回收、维修同单登记，区分成交、定金与待跟进。'
              },
              {
                tag: '单据联动',
                title: '关联销售单回填 + 变更二次确认',
                text: '已成交自动关联真实销售单，改回未成交时弹窗确认解绑防误删。'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'traffic-flow',
            hideCaption: true
          }
        ]
      },
      {
        id: 'product-and-system',
        number: '05',
        title: '进销存全貌与 0→1 组件库',
        description: '其余核心业务高保真集中呈现，352 个主组件保障全端一致。',
        blocks: [
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'inv',
                label: '库存与库龄预警',
                badge: '二手/新机列表 · 五维底栏筛选 · 超期预警',
                mediaId: 'inventory-flow'
              },
              {
                id: 'pos',
                label: '销售开单与出库',
                badge: '机器与配件同单出库 · 结算确认 · 成功回执',
                mediaId: 'pos-sale'
              },
              {
                id: 'perf',
                label: '门店与店员业绩',
                badge: '深色目标双环 · 经营总览 · 店员明细排行',
                mediaId: 'analytics-showcase'
              },
              {
                id: 'ds',
                label: '0→1 组件库与空态',
                badge: '26 个页面 · 352 个主组件 · 16 套业务空状态',
                mediaId: 'empty-states'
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
