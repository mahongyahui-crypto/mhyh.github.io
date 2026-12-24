// Generated from reviewed project records.
export const CASE_RECORDS = [
  {
    id: 'wanji-erp',
    slug: 'wanji-erp',
    order: 1,
    number: 1,
    title: '企业级 ERP 视觉升级',
    subtitle: '存量覆盖 2000+ 企业客户的 PC 端核心经营系统，不动业务路径重构视觉与看板。',
    summary: '1 周内独立搭建 UI 设计基线并输出核心页面与典型框架范本，其余存量页面交由研发团队按基线复用落地。',
    cardSummary: '重构工作台、双环数据看板与库存列表体验。',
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
    "title": "连锁门店管理 App",
    "subtitle": "为连锁二手数码门店设计移动工作台，串联开店检查、顾客接待和经营分析。",
    "summary": "从 0 到 1 负责 App 的 UI/UX 与组件库，独立完成客流、考勤打卡和门店 SOP 的产品方案与交互设计。",
    "cardSummary": "0→1 连锁门店 App：独立主导打卡、SOP、客流交互及组件库。",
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
      "src": "assets/cases/wanji-app/cover.webp?v=20261216-v59.91",
      "alt": "连锁门店管理 App 核心界面三联展示"
    },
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
    title: '餐饮 SaaS 管理系统',
    subtitle: '陕西超掌柜 PC 端餐饮后台从 0 到 1 设计与重构，覆盖工作台、数据、进销存与商品。',
    summary: '在陕西超掌柜科技有限公司任职期间（前期无产品经理），独立负责餐饮 SaaS 后台从 0 到 1 产品交互及后续改版重构，协同研发推进上线。',
    cardSummary: '从 0 到 1 搭建并主导改版：工作台、数据中心、进销存与商品管理。',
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
    id: 'wanji-miniprogram',
    slug: 'wanji-miniprogram',
    order: 5,
    number: 5,
    title: '万机小程序｜经营体验重构与视觉体系升级',
    subtitle: '二手数码 B 端经营工具，从库存记录升级为经营看板与上下游协同。',
    summary: '约一周完成小程序 UI/UX 重构、视觉基线与组件库，协同研发完成一期上线。',
    cardSummary: '经营数据前置、上下游分流与小程序设计基线。',
    category: 'MINI PROGRAM REDESIGN',
    type: 'MINI PROGRAM REDESIGN',
    role: '独立 UI/UX 与视觉体系（PM 主导产品方案，协同研发落地）',
    scope: '首页工作台 · 上下游协同 · 加盟页 · 经营海报 · 小程序组件库',
    status: '2026-12-18 一期已上线，持续迭代中',
    contentStatus: '',
    explicitMedia: true,
    layout: 'editorial',
    published: true,
    detailReady: true,
    publicPermission: '已公开',
    palette: ['#f6ebd8', '#fbf6ec', '#eedcb9'],
    ambient: '#d8a64e',
    posterTheme: 'ribbon',
    imageKind: 'wide',
    heroImage: 'assets/cases/wanji-miniprogram/plate-hero.webp?v=20261223-v60.10',
    heroImageAlt: '万机小程序核心界面总览（高频开单 · 首页工作台 · 个人中心）',
    heroCaption: '',
    poster: {
      src: 'assets/cases/wanji-miniprogram/plate-hero.webp?v=20261223-v60.10',
      alt: '万机小程序核心界面总览'
    },
    media: [
      {
        id: 'home-focus',
        src: 'assets/cases/wanji-miniprogram/plate-home-focus.webp?v=20261223-v60.10',
        alt: '首页工作台与经营概况、上下游分流局部特写',
        caption: ''
      },
      {
        id: 'peer-core',
        src: 'assets/cases/wanji-miniprogram/plate-peer-core.webp?v=20261223-v60.10',
        alt: '上游同行清单与下游上游货源',
        caption: ''
      },
      {
        id: 'peer-transfer',
        src: 'assets/cases/wanji-miniprogram/plate-peer-transfer.webp?v=20261223-v60.10',
        alt: '二期加价转存方案：零售价与同行价分档加价',
        caption: ''
      },
      {
        id: 'peer-guides',
        src: 'assets/cases/wanji-miniprogram/plate-peer-guides.webp?v=20261223-v60.10',
        alt: '上游邀请同行与下游一键搬家操作引导海报',
        caption: ''
      },
      {
        id: 'fr-p0',
        src: 'assets/cases/wanji-miniprogram/plate-fr-p0.webp?v=20261223-v60.11',
        alt: '加盟落地页 · 首屏对比：左一期插画版，右最终版开业实拍',
        caption: ''
      },
      {
        id: 'fr-p1',
        src: 'assets/cases/wanji-miniprogram/plate-fr-p1.webp?v=20261224-v60.13',
        alt: '加盟落地页 · 四大赋能对比：左一期文字卡片，右最终版实景落地案例',
        caption: ''
      },
      {
        id: 'fr-p23',
        src: 'assets/cases/wanji-miniprogram/plate-fr-p23.webp?v=20261223-v60.11',
        alt: '加盟落地页 · 加盟流程与合伙人标准对比',
        caption: ''
      },
      {
        id: 'fr-p4',
        src: 'assets/cases/wanji-miniprogram/plate-fr-p4.webp?v=20261224-v60.13',
        alt: '加盟落地页 · 留资表单对比：左一期基础表单，右最终版赠礼引导与企微 1 对 1',
        caption: ''
      },
      {
        id: 'share-stats',
        src: 'assets/cases/wanji-miniprogram/plate-share-stats.webp?v=20261223-v60.10',
        alt: '机器经营统计与晒晒经营海报配置页',
        caption: ''
      },
      {
        id: 'member-cards',
        src: 'assets/cases/wanji-miniprogram/member-cards.webp?v=20261223-v60.10',
        alt: '个人中心 · 流光质感会员卡全套',
        caption: ''
      },
      {
        id: 'member-tags',
        src: 'assets/cases/wanji-miniprogram/member-tags.webp?v=20261223-v60.10',
        alt: '个人中心 · 会员等级标签全 6 档',
        caption: ''
      },
      {
        id: 'profile-icons',
        src: 'assets/cases/wanji-miniprogram/profile-icons.webp?v=20261223-v60.10',
        alt: '个人中心业务图标组件',
        caption: ''
      },
      {
        id: 'member-expiry',
        src: 'assets/cases/wanji-miniprogram/member-expiry.webp?v=20261223-v60.10',
        alt: '会员到期情感化动效弹窗',
        caption: ''
      },
      {
        id: 'design-baseline',
        src: 'assets/cases/wanji-miniprogram/design-baseline.webp?v=20261223-v60.10',
        alt: '万机管家小程序 UI 设计基线',
        caption: ''
      }
    ],
    sections: [
      {
        id: 'home-refactor',
        number: '01',
        title: '产品规模与首页工作台重构',
        description: '经营数据前置首屏，高频出入库与上下游清晰分层。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '产品体量',
                title: '375万+ 累计 · 5万+ 日访',
                text: '原有 13万+ 日打开、85万+ 日页面访问，升级经营与营销能力。'
              },
              {
                tag: '经营前置',
                title: '核心指标与高频大卡',
                text: '销售与毛利置顶，快速录入、扫码出库独立成大卡。'
              },
              {
                tag: '场景分流',
                title: '有货 / 没货双色分流',
                text: '直白区分下游代理与上游货源，降低寻路成本。'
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
        number: '02',
        title: '上下游业务隔离与新功能教育',
        description: '隔离上下游角色路径，配套引导海报降低上手门槛。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '角色隔离',
                title: '同行清单与上游货源分离',
                text: '拆分邀请审核与找货货盘，避免多角色状态混杂。'
              },
              {
                tag: '功能教育',
                title: '双端操作引导海报',
                text: '讲清邀请同行与一键搬家步骤，降低初次使用阻力。'
              }
            ]
          },
          {
            type: 'interactive-toggle',
            states: [
              { id: 'peer-core', label: '一期 · 同行与货源', badge: '同行清单 · 上游货源', mediaId: 'peer-core' },
              { id: 'peer-transfer', label: '二期方案 · 加价转存', badge: '零售价直转 · 同行价分档加价', mediaId: 'peer-transfer' },
              { id: 'peer-guides', label: '上下游引导海报', badge: '上游邀请 · 下游一键搬家', mediaId: 'peer-guides' }
            ]
          }
        ]
      },
      {
        id: 'growth-marketing',
        number: '03',
        title: '加盟商业表达与动态经营海报',
        description: '加盟页商业表达迭代；经营海报收敛为通用模板。',
        blocks: [
          {
            type: 'cards',
            columns: 2,
            items: [
              {
                tag: '加盟迭代',
                title: '一期线上版 → 改版最终版',
                text: '聚焦货源、品牌与品控信任，最终版补强门店实景。'
              },
              {
                tag: '晒晒经营',
                title: '27 套构想收敛为通用模板',
                text: 'PM 定规则，设计师负责视觉并结合研发约束模板化。'
              }
            ]
          },
          {
            type: 'interactive-toggle',
            states: [
              { id: 'fr-p0', label: '01 首屏信任', badge: '插画概念 → 门店开业实拍', mediaId: 'fr-p0' },
              { id: 'fr-p1', label: '02 四大赋能', badge: '文字卡片 → 真实落地实录', mediaId: 'fr-p1' },
              { id: 'fr-p23', label: '03 流程与合伙人', badge: '合作步骤 · 筛选标准', mediaId: 'fr-p23' },
              { id: 'fr-p4', label: '04 留资与企微', badge: '基础表单 → 赠礼 + 企微 1 对 1', mediaId: 'fr-p4' }
            ]
          },
          {
            type: 'image',
            mediaId: 'share-stats',
            hideCaption: true
          }
        ]
      },
      {
        id: 'design-system',
        number: '04',
        title: '小程序设计基线与组件体系',
        description: '源自 Figma 真实规范，贯通色彩、字体、组件与动效。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '色彩与字体',
                title: '14 色变量 · 12 套字号',
                text: '品牌暖金 #FFB237 为主，PingFang SC 收敛为 10–18px。'
              },
              {
                tag: '栅格与圆角',
                title: '402px 画板 · 4px 间距',
                text: '12px 边距，4/8/12/20/999px 整数圆角与 5 档投影。'
              },
              {
                tag: '组件与动效',
                title: '6 档会员卡 · 到期弹窗',
                text: '沉淀图标库、流光会员视觉及会员到期情感化弹窗。'
              }
            ]
          },
          {
            type: 'gallery',
            mediaIds: ['member-cards', 'member-tags'],
            hideCaption: true
          },
          {
            type: 'image',
            mediaId: 'profile-icons',
            hideCaption: true
          },
          {
            type: 'embed',
            title: '会员到期 · 情感化动效弹窗',
            note: '弹簧入场 · 低电量闪烁 · 充能高光扫过',
            height: 500,
            src: 'assets/cases/wanji-miniprogram/member-expiry-demo.html?v=20261223-v60.12'
          },
          {
            type: 'image',
            mediaId: 'design-baseline',
            hideCaption: true
          }
        ]
      },
      {
        id: 'delivery-reflection',
        number: '05',
        title: 'AI 协作、上线响应与复盘',
        description: 'AI 辅助交付、12-18 异常响应与后续观察规划。',
        blocks: [
          {
            type: 'cards',
            columns: 3,
            items: [
              {
                tag: '01 / AI 协作',
                title: 'Codex + Antigravity 辅助',
                text: '辅助素材探索与规范搭建，设计师主导精修与交付。'
              },
              {
                tag: '02 / 上线响应',
                title: '12-18 旧码异常快速闭环',
                text: '联动研发排查与客服安抚，提供新码临时方案直至修复。'
              },
              {
                tag: '03 / 观察复盘',
                title: '预留 7 天 / 30 天快照',
                text: '预留 12-25 与 01-17 同口径复盘，后续补齐行为调研。'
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
    id: 'service-desk',
    slug: 'service-desk',
    order: 8,
    number: 8,
    title: '客服工作台体验优化',
    subtitle: '面向 B2B 专属服务群的 PC 客服工作台重构，聚焦角色辨识、超时预警与接待提效。',
    summary: '面向 B2B 专属服务群的 PC 客服工作台重构，串联左右分栏消息流、SLA 预警、客户画像与共享快捷回复。',
    cardSummary: 'B2B 专属服务群客服工作台重构与可交互原型。',
    category: 'PRODUCT & UX DESIGN',
    type: 'B2B WORKBENCH',
    role: '独立负责体验方案、交互设计与高保真原型',
    scope: '服务接待 · 客户画像 · 快捷回复 · 接待日报',
    status: '已上线（附可交互原型）',
    published: true,
    detailReady: true,
    explicitMedia: true,
    palette: ['#e6eef9', '#f3f7fc', '#d5e4f7'],
    ambient: '#3b82f6',
    posterTheme: 'orbit',
    imageKind: 'wide',
    heroImage: 'assets/cases/service-desk/hero-workbench.webp',
    heroImageAlt: '企业经营管理平台客服工作台体验优化后主界面',
    poster: {
      src: 'assets/cases/service-desk/hero-workbench.webp',
      alt: '客服工作台体验优化主界面'
    },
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
  }
];
