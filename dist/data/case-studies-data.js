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
    title: '门店经营移动 App',
    subtitle: '独立主导连锁门店移动 App 整体 UI 体系与组件库，覆盖库存、开单、业绩与售后全链路。',
    summary: '独立主导整体 UI 体系与组件库，覆盖 26 个业务页面、352 个主组件与库存、开单、业绩、售后核心链路。',
    cardSummary: '移动端库存、开单、业绩与 352 个主组件体系建设。',
    category: 'MOBILE PRODUCT',
    type: 'MOBILE PRODUCT',
    role: '独立主导 UI 体系、组件库及核心业务设计',
    scope: '首页 · 库存预警 · 开单售后 · 业绩 · 组件库',
    status: '已上线运营 · 完整案例',
    contentStatus: '',
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#dcebe6', '#edf3ed', '#cdd8d3'],
    ambient: '#7eb09d',
    posterTheme: 'ribbon',
    imageKind: 'wide',
    heroImage: 'assets/cases/wanji-app/cover.webp?v=20261216-v59.90',
    heroImageAlt: '门店经营移动 App 核心界面三联展示：库存列表、工作台首页与门店业绩总览',
    heroCaption: '',
    explicitMedia: true,
    poster: {
      src: 'assets/cases/wanji-app/cover.webp?v=20261216-v59.90',
      alt: '门店经营移动 App 核心界面三联展示'
    },
    media: [
      {
        id: 'home-workbench',
        src: 'assets/cases/wanji-app/home-workbench.webp?v=20261216-v59.90',
        alt: '门店工作台首页、V1.1 业务域分组改版与个人中心',
        caption: ''
      },
      {
        id: 'inventory-flow',
        src: 'assets/cases/wanji-app/inventory-flow.webp?v=20261216-v59.90',
        alt: '二手与新机库存列表、五维底栏筛选与超期库龄预警',
        caption: ''
      },
      {
        id: 'inventory-detail',
        src: 'assets/cases/wanji-app/inventory-detail.webp?v=20261216-v59.90',
        alt: '一机一码机况详情、操作日志与单台快速出库表单',
        caption: ''
      },
      {
        id: 'pos-inbound',
        src: 'assets/cases/wanji-app/pos-inbound.webp?v=20261216-v59.90',
        alt: '单台入库选择型号、点选机况与成本定价区',
        caption: ''
      },
      {
        id: 'pos-sale',
        src: 'assets/cases/wanji-app/pos-sale.webp?v=20261216-v59.90',
        alt: '机器与配件组合出库、结算方式确认与出库成功回执',
        caption: ''
      },
      {
        id: 'pos-return',
        src: 'assets/cases/wanji-app/pos-return.webp?v=20261216-v59.90',
        alt: '销售退货单列表与退货毛利明细详情',
        caption: ''
      },
      {
        id: 'analytics-showcase',
        src: 'assets/cases/wanji-app/analytics-showcase.webp?v=20261216-v59.90',
        alt: '门店业绩目标达成双环看板、经营总览与店员业绩排行',
        caption: ''
      },
      {
        id: 'empty-states',
        src: 'assets/cases/wanji-app/empty-states.webp?v=20261216-v59.90',
        alt: '覆盖进销存、客流、排班与消息的 16 套统一业务空状态插画组件',
        caption: ''
      }
    ],
    sections: [
      {
        id: 'overview',
        number: '01',
        title: '视觉体系与全局架构',
        description: '服务连锁门店一线高频操作，统一 26 个业务页面体验。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / 视觉语言',
                title: '品牌红聚焦 · 浅灰降噪',
                text: '品牌红强化开单与主操作，白卡浅灰耐看清晰。'
              },
              {
                tag: '02 / 交互框架',
                title: '底部居中红圆一键开单',
                text: '工作台、库存、业绩与我的围绕高频开单展开。'
              },
              {
                tag: '03 / 组件沉淀',
                title: '26 个页面 · 352 个主组件',
                text: '沉淀导航、筛选、卡片与 16 套空状态组件。'
              }
            ]
          },
          {
            type: 'image',
            mediaId: 'home-workbench',
            hideCaption: true
          }
        ]
      },
      {
        id: 'inventory',
        number: '02',
        title: '库存管理：多维查机与库龄预警',
        description: '从扫码检索、五维筛选到超期预警，压缩一线找机成本。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '高频找机',
                title: '二手/新机切换 + 五维底栏筛选',
                text: '顶部支持扫 IMEI 秒查，底部抽屉收口渠道、成色、内存与电池条件。'
              },
              {
                tag: '周转止损',
                title: '悬浮预警入口 + 一机一码详情',
                text: '左下角常驻库龄预警，一键直达超 30 天高库龄机型并快速调价出库。'
              }
            ]
          },
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'inv-flow',
                label: '列表 · 筛选 · 预警',
                badge: '二手/新机列表 · 五维筛选 · 库龄预警',
                mediaId: 'inventory-flow'
              },
              {
                id: 'inv-detail',
                label: '详情与快速出库',
                badge: '一机一码机况 · 操作日志 · 单台出库表单',
                mediaId: 'inventory-detail'
              }
            ]
          }
        ]
      },
      {
        id: 'pos-flow',
        number: '03',
        title: '核心闭环：入库、销售与退货',
        description: '点选标签替代手工输入，打通门店收机、卖机与售后链路。',
        blocks: [
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'inbound',
                label: '单台入库',
                badge: '型号快选 · 点选机况 · 底部常驻定价区',
                mediaId: 'pos-inbound'
              },
              {
                id: 'sale',
                label: '销售开单',
                badge: '机器与配件同单出库 · 结算确认 · 成功回执',
                mediaId: 'pos-sale'
              },
              {
                id: 'return',
                label: '销售退货',
                badge: '退货订单列表 · 退货金额与毛利核对',
                mediaId: 'pos-return'
              }
            ]
          }
        ]
      },
      {
        id: 'analytics-components',
        number: '04',
        title: '经营业绩与 16 套空状态组件',
        description: '移动端一眼掌握门店达成率，组件库收口全场景空态细节。',
        blocks: [
          {
            type: 'interactive-toggle',
            states: [
              {
                id: 'analytics',
                label: '门店与店员业绩',
                badge: '深色目标双环 · 经营总览 · 店员明细排行',
                mediaId: 'analytics-showcase'
              },
              {
                id: 'empty-states',
                label: '16 套空状态组件',
                badge: '进销存 · 客流 · 排班 · 消息全场景统一',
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
