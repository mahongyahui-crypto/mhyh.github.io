// Canonical project data for the portfolio and case dialog.
export const PROJECTS = {
  enterpriseApp: {
    kicker: 'CASE STUDY / 01',
    index: '01 / ENTERPRISE APP UI',
    title: '企业版 App UI · 业务移动端',
    summary: '覆盖销售管理、仅出库、售后出库、配件申领、销售出库、已销售订单和财务管理等移动端业务场景，把门店高频任务组织成清晰的入口、列表与状态。',
    role: 'UI / 交互设计',
    focus: '销售 · 售后 · 配件 · 财务',
    output: 'UI 稿 · 业务流程 · 状态设计'
  },
  enterprisePC: {
    kicker: 'CASE STUDY / 02',
    index: '02 / ENTERPRISE PC UI',
    title: '企业版 PC 改版 · 工作台与经营数据',
    summary: '从快捷菜单、经营数据、销售指标到库存列表与筛选，重新整理后台首页与关键列表，让企业版 PC 更接近门店经营和管理者决策的真实工作流。',
    role: 'UI / 产品设计',
    focus: '工作台 · 数据看板 · 库存列表',
    output: '页面改版 · 交互状态 · 高保真'
  },
  crmAI: {
    kicker: 'CASE STUDY / 03',
    index: '03 / CRM AI PRODUCT',
    title: 'CRM AI 销售助手 · 从会话到跟进',
    summary: '围绕 AI 自动会话、新建会话、线索/客户管理、通话资料、客户分析、跟进建议和字段回填，设计默认、运行、成功、失败、重试和权限等完整状态，让 AI 结果能继续被使用。',
    role: '产品 / UI / 交互设计',
    focus: 'AI 会话 · 线索 · 客户 · 证据',
    output: '高保真交付 · 可点击原型 · 状态矩阵'
  },
  privateMall: {
    kicker: 'PROJECT / 04',
    index: '04 / PRIVATE MALL',
    title: '私域商城小程序 · 从许愿到下单',
    summary: '围绕许愿瓶、商品分类、商品详情、收藏、确认订单、订单状态和回收设备信息，整理一套私域商城小程序的用户路径。',
    role: 'UI / 产品设计',
    focus: '许愿 · 商品 · 订单 · 回收',
    output: '小程序 UI · 用户流程 · 状态页面'
  },
  chainApp: {
    kicker: 'PROJECT / 05',
    index: '05 / CHAIN APP',
    title: '连锁门店管理 APP',
    summary: '覆盖门店工作台、采购、销售、库存、会员、客流、考勤、门店运营 SOP 和个人中心等连锁版 App 场景。',
    role: 'UI / 产品设计',
    focus: '门店工作台 · 经营模块 · 角色入口',
    output: 'App UI · 导航结构 · 业务入口'
  },
  storeApp: {
    kicker: 'PROJECT / 06',
    index: '06 / STORE APP',
    title: '门店版 App · 维修与订单状态',
    summary: '覆盖 设备入库、服务费管理、维修开单、订单超时、私域商城分享、第三方平台授权和消息通知等门店端场景。',
    role: 'UI / 交互设计',
    focus: '设备登记 · 维修 · 订单 · 分享',
    output: 'App UI · 异常状态 · 操作引导'
  },
  storePC: {
    kicker: 'PROJECT / 07',
    index: '07 / STORE PC',
    title: '门店版 PC · 工作台与经营数据',
    summary: '围绕工作台、销售、库存、私域商城、客户经营、AI 销售管家、财务和统计，构建门店版 PC 的经营数据入口。',
    role: 'UI / 产品设计',
    focus: '经营数据 · 快捷入口 · 门店切换',
    output: 'PC UI · 数据模块 · 组件框架'
  },
  recycle: {
    kicker: 'PROJECT / 08',
    index: '08 / RECYCLE ORDER',
    title: '二手回收交易平台',
    summary: '围绕发布线索、线索大厅、指派、回收订单、订单详情、线索结算、通知中心和超时状态，设计回收业务的完整状态链。',
    role: 'UI / 交互设计',
    focus: '线索 · 接单 · 上门 · 结算',
    output: '移动端 UI · 状态矩阵 · 业务流程'
  }
};

export const PRODUCT_CASES = {
  superAdmin: {
    kicker: 'PRODUCT CASE / P01',
    index: 'P01 / BACKEND PRODUCT DESIGN',
    title: '企业后台财务原型',
    summary: '围绕财务操作、权限与审计，设计可核对的管理流程和交互原型。',
    role: '产品 / 交互 / 原型设计',
    focus: '财务流程 · 权限 · 审计',
    output: 'HTML 交互原型 · 状态流程 · 弹窗与表格'
  },
  smartReplenish: {
    kicker: 'PRODUCT CASE / P02',
    index: 'P02 / APP + PC PRODUCT DESIGN',
    title: '门店补货规则原型',
    summary: '从销售数据、库存维度和门店权限出发，设计可解释的智能补货建议，让店长知道为什么补、补多少，以及修改之后发生了什么。',
    role: '产品 / UI / 交互设计',
    focus: '规则计算 · 权限 · 通知 · 追溯',
    output: '需求方案 · App/PC 原型 · 验收口径'
  },
  warningLinkage: {
    kicker: 'PRODUCT CASE / P03',
    index: 'P03 / PC PRODUCT DESIGN',
    title: '企业版首页预警联动 · 从发现问题到进入处理',
    summary: '把库存年龄、未到货和相关列表接到企业版 PC 首页，用预警卡片降低重复查找成本，同时保留阈值、筛选、空态、错误态和权限边界。',
    role: '产品 / PC 交互设计',
    focus: '首页预警 · 阈值设置 · 列表联动',
    output: '需求方案 · HTML 原型 · 验收状态'
  }
};

export const CASE_LIBRARY = { ...PROJECTS, ...PRODUCT_CASES };
