const V = '20261224-v60.14';

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function url(prefix, path) {
  const clean = String(path || '').replace(/^\.\//, '');
  return `${prefix}${clean}`;
}

function zoomAttrs(mode, src, alt, caption) {
  if (mode === 'page') {
    return `data-lightbox-trigger data-lightbox-src="${esc(src)}" data-lightbox-alt="${esc(alt)}" data-lightbox-caption="${esc(caption || alt)}"`;
  }
  return `data-cr-zoom="${esc(src)}" data-cr-alt="${esc(alt)}" data-cr-caption="${esc(caption || alt)}"`;
}

export function renderEditorialCase(project, options = {}) {
  if (project?.slug !== 'wanji-miniprogram') return '';
  const prefix = options.prefix || '';
  const mode = options.mode || 'modal';
  const base = `${prefix}assets/cases/wanji-miniprogram/`;

  const imgZoom = (file, alt, caption, extraClass = '', loading = 'lazy', dims = '') => {
    const src = `${base}${file}?v=${V}`;
    return `<button type="button" class="cr-ed-zoom ${extraClass}" ${zoomAttrs(mode, src, alt, caption || alt)} aria-label="放大查看：${esc(alt)}">
      <img ${dims} src="${esc(src)}" alt="${esc(alt)}" loading="${loading}" decoding="async" />
    </button>`;
  };

  const franchiseStates = [
    {
      id: 'fr-p0',
      label: '首屏信任',
      badge: '插画概念 → 门店实拍首屏',
      file: 'plate-fr-p0.webp',
      alt: '加盟落地页首屏对比：一期暖金插画对比最终版门店开业实拍'
    },
    {
      id: 'fr-p1',
      label: '四大赋能',
      badge: '摘要卡片 → 实录证据链',
      file: 'plate-fr-p1.webp',
      alt: '加盟落地页四大赋能对比：文字摘要升级为实拍视频、订单与门店落地实录'
    },
    {
      id: 'fr-p23',
      label: '流程与合伙人',
      badge: '节点优化 · 合伙人共鸣升级',
      file: 'plate-fr-p23.webp',
      alt: '加盟落地页加盟流程与合伙人模块对比'
    },
    {
      id: 'fr-p4',
      label: '留资与企微',
      badge: '纯表单 → 资料钩子 + 企微直连',
      file: 'plate-fr-p4.webp',
      alt: '加盟落地页表单与企微模块对比：新增资料钩子、企微扫码与吸底引导'
    }
  ];

  const franchiseTabs = franchiseStates.map((s, idx) => `
    <button type="button" class="cr-it-tab${idx === 0 ? ' is-active' : ''}" data-it-set="${s.id}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${esc(s.label)}</button>`).join('');

  const franchiseSlides = franchiseStates.map((s, idx) => {
    const src = `${base}${s.file}?v=${V}`;
    return `<div class="cr-it-slide${idx === 0 ? ' is-active' : ''}" data-it-slide="${s.id}" data-it-badge="${esc(s.badge)}" data-it-src="${esc(src)}" data-it-alt="${esc(s.alt)}" data-it-caption="${esc(s.badge)}"${idx === 0 ? '' : ' aria-hidden="true"'}>
      <button type="button" class="cr-ed-zoom" ${zoomAttrs(mode, src, s.alt, s.badge)} aria-label="放大查看：${esc(s.alt)}">
        <img width="1600" height="900" src="${esc(src)}" alt="${esc(s.alt)}" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="async" />
      </button>
    </div>`;
  }).join('');

  return `<article class="cr-ed" aria-label="${esc(project.title)}">
    <section class="cr-ed-hero">
      <div class="cr-ed-hero-head">
        <div>
          <h1 id="caseReaderTitle" class="cr-ed-title">万机小程序</h1>
          <p class="cr-ed-sub">从记录生意，到了解生意。</p>
        </div>
        <dl class="cr-ed-meta">
          <div><dt>角色</dt><dd>独立 UI/UX 设计 · 视觉体系</dd></div>
          <div><dt>设计周期</dt><dd>约一周</dd></div>
          <div><dt>项目状态</dt><dd>2026.12.18 一期上线</dd></div>
          <div><dt>行业</dt><dd>二手数码 · B 端经营工具</dd></div>
        </dl>
      </div>
      <figure class="cr-ed-hero-visual">
        ${imgZoom('plate-hero.webp', '开单、首页工作台与个人中心设计稿', '万机小程序核心界面：开单 · 首页工作台 · 个人中心', '', 'eager', 'width="1600" height="900" fetchpriority="high"')}
      </figure>
      <div class="cr-ed-numbers" aria-label="产品历史运营规模">
        <div><strong>375万+</strong><span>累计用户</span></div>
        <div><strong>5万+</strong><span>历史单日访问人数</span></div>
        <div><strong>13万+</strong><span>历史单日打开次数</span></div>
        <div><strong>85万+</strong><span>历史单日页面访问</span></div>
      </div>
      <p class="cr-ed-footnote">产品后台历史快照：2026.11.30、12.22。仅反映产品运营规模，不代表改版增长。</p>
    </section>

    <section class="cr-ed-section" id="cr-sec-home">
      <div class="cr-ed-head">
        <h2>让经营信息<br>成为首页的核心</h2>
        <p class="cr-ed-lede">用户打开系统，不只是为了入库和出库，也需要快速了解库存、销量和利润。按照业务重要性与使用频率，重新组织工作台。</p>
      </div>
      <figure class="cr-ed-full">
        ${imgZoom('plate-home-focus.webp', '工作台定稿及经营概况、上下游入口局部', '首页工作台定稿与经营概况、高频入口、上下游分流细节', '', 'lazy', 'width="1600" height="900"')}
      </figure>
      <div class="cr-ed-decision">
        <article><h3>经营数据前置</h3><p>让核心数据在首屏形成清晰的信息入口。</p></article>
        <article><h3>高频任务独立</h3><p>快速录入与扫码出库使用大卡片，其余管理入口以图标组织。</p></article>
        <article><h3>上下游分流</h3><p>用「有货 / 没货」帮助商家区分经营场景。</p></article>
      </div>
    </section>

    <section class="cr-ed-section" id="cr-sec-system">
      <div class="cr-ed-head">
        <h2>建立一套属于<br>小程序的设计体系</h2>
        <p class="cr-ed-lede">独立沉淀 Figma 视觉规范与组件库。以统一的基础规则支撑多业务模块设计与交付。</p>
      </div>

      <div class="cr-ed-subhead">
        <h3>品牌与语义色彩</h3>
        <span>14 色变量 · Figma 基线</span>
      </div>
      <div class="cr-ed-palette">
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#FFB237"></div><div class="cr-ed-swatch-meta">品牌暖金<small>#FFB237</small></div></div>
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#FF6B2C"></div><div class="cr-ed-swatch-meta">板块暖橙<small>#FF6B2C</small></div></div>
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#FFF3CC"></div><div class="cr-ed-swatch-meta">暖金浅底<small>#FFF3CC</small></div></div>
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#A26405"></div><div class="cr-ed-swatch-meta">暖金深字<small>#A26405</small></div></div>
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#7A3E00"></div><div class="cr-ed-swatch-meta">光泽金深棕<small>#7A3E00</small></div></div>
      </div>
      <div class="cr-ed-neutral">
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#F5F4F6"></div><div class="cr-ed-swatch-meta">页面背景灰<small>#F5F4F6</small></div></div>
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#FFFFFF"></div><div class="cr-ed-swatch-meta">纯白卡片<small>#FFFFFF</small></div></div>
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#F7F8FA"></div><div class="cr-ed-swatch-meta">次级浅底<small>#F7F8FA</small></div></div>
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#ECEEF2"></div><div class="cr-ed-swatch-meta">分割线<small>#ECEEF2</small></div></div>
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#1B1C1C"></div><div class="cr-ed-swatch-meta">主标题<small>#1B1C1C</small></div></div>
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#4E5969"></div><div class="cr-ed-swatch-meta">正文<small>#4E5969</small></div></div>
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#86909C"></div><div class="cr-ed-swatch-meta">辅助灰<small>#86909C</small></div></div>
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#1677FF"></div><div class="cr-ed-swatch-meta">交互蓝<small>#1677FF</small></div></div>
        <div class="cr-ed-swatch"><div class="cr-ed-swatch-color" style="--c:#E53935"></div><div class="cr-ed-swatch-meta">警示红<small>#E53935</small></div></div>
      </div>

      <div class="cr-ed-system-split">
        <div class="cr-ed-type">
          <h3>PingFang SC</h3>
          <div class="cr-ed-type-big">639,142.50</div>
          <div class="cr-ed-type-row"><span>18 px</span><span style="font-size:18px;font-weight:650">经营概况 · 主标题</span></div>
          <div class="cr-ed-type-row"><span>16 px</span><span style="font-size:16px;font-weight:600">机器管理</span></div>
          <div class="cr-ed-type-row"><span>14 px</span><span style="font-size:14px">快速录入</span></div>
          <div class="cr-ed-type-row"><span>12 px</span><span style="font-size:12px">销售金额（元）</span></div>
          <div class="cr-ed-type-row"><span>10 px</span><span style="font-size:10px;color:#777">辅助说明</span></div>
          <p class="cr-ed-footnote">展示字阶示例；完整 12 套 Text Styles 以 Figma 原始规范为准。</p>
        </div>
        <div class="cr-ed-space">
          <h3>4px 基线间距</h3>
          <div class="cr-ed-space-row"><span>4 px</span><div class="cr-ed-space-bar" style="--s:4"></div></div>
          <div class="cr-ed-space-row"><span>8 px</span><div class="cr-ed-space-bar" style="--s:8"></div></div>
          <div class="cr-ed-space-row"><span>12 px</span><div class="cr-ed-space-bar" style="--s:12"></div></div>
          <div class="cr-ed-space-row"><span>16 px</span><div class="cr-ed-space-bar" style="--s:16"></div></div>
          <div class="cr-ed-space-row"><span>24 px</span><div class="cr-ed-space-bar" style="--s:24"></div></div>
          <h3 class="cr-ed-space-sub">圆角规则</h3>
          <div class="cr-ed-radius-row">
            <div><b style="--r:4px"></b>4</div>
            <div><b style="--r:8px"></b>8</div>
            <div><b style="--r:12px"></b>12</div>
            <div><b style="--r:20px"></b>20</div>
            <div><b style="--r:999px"></b>999</div>
          </div>
          <p class="cr-ed-footnote">402 × 874 px 画板 · 12 px 安全边距</p>
        </div>
      </div>

      <div class="cr-ed-components">
        <div class="cr-ed-subhead">
          <h3>组件与会员视觉体系</h3>
          <span>真实 Figma 源图</span>
        </div>
        <div class="cr-ed-component-grid">
          <figure>${imgZoom('member-cards.webp', '流光质感会员卡设计', '流光质感会员卡组件', '', 'lazy', 'width="842" height="419"')}</figure>
          <figure>${imgZoom('member-tags.webp', '六档会员等级标签', '六档会员等级标签体系', '', 'lazy', 'width="546" height="274"')}</figure>
        </div>
        <figure class="cr-ed-icons">
          ${imgZoom('profile-icons.webp', '个人中心业务图标组件', '个人中心业务图标矩阵', '', 'lazy', 'width="936" height="618"')}
        </figure>
        <div class="cr-ed-links">
          <button type="button" class="cr-ed-source-link" ${zoomAttrs(mode, `${base}design-baseline.webp?v=${V}`, '万机小程序完整 Figma 设计基线', '完整设计基线（402×874 栅格 / 色彩 / 字阶 / 间距圆角）')}>查看完整设计基线 ↗</button>
        </div>
      </div>

      <div class="cr-ed-motion">
        <div class="cr-ed-subhead">
          <h3>情感化交互 · 会员到期动效弹窗</h3>
          <span>独立可交互演示 · 点击可重播</span>
        </div>
        <div class="cr-ed-embed-frame">
          <iframe src="${esc(`${base}member-expiry-demo.html?v=${V}`)}" title="万机管家会员到期情感化动效弹窗演示" loading="lazy" scrolling="no"></iframe>
        </div>
      </div>
    </section>

    <section class="cr-ed-section" id="cr-sec-business">
      <div class="cr-ed-head">
        <h2>两种经营场景，<br>两条业务路径</h2>
        <p class="cr-ed-lede">区分上下游信息和操作，将邀请同行、寻找货源放入不同路径。通过引导海报，让用户理解新功能及实际用途。</p>
      </div>
      <div class="cr-ed-business-grid">
        <figure>
          ${imgZoom('plate-peer-core.webp', '同行清单与上游货源设计', '同行清单 / 上游货源', '', 'lazy', 'width="1600" height="900"')}
          <figcaption>同行清单 / 上游货源</figcaption>
        </figure>
        <figure>
          ${imgZoom('plate-peer-guides.webp', '上下游功能引导海报', '新功能教育 / 操作引导', '', 'lazy', 'width="1600" height="900"')}
          <figcaption>新功能教育 / 操作引导</figcaption>
        </figure>
      </div>
    </section>

    <section class="cr-ed-section" id="cr-sec-growth">
      <div class="cr-ed-head">
        <h2>从经营数据<br>到可分享的海报</h2>
        <p class="cr-ed-lede">最初考虑为 27 种角色独立制作视觉。与研发沟通后，考虑资源体积与加载体验，改用可复用的通用模板。</p>
      </div>
      <figure class="cr-ed-full">
        ${imgZoom('share-posters-3state.webp', '三种经营状态的晒晒经营最终海报设计：出货掌柜、货架守门员、静音小掌柜', '三种经营状态复用模板：出货掌柜 / 货架守门员 / 静音小掌柜', '', 'lazy', 'width="1308" height="770"')}
      </figure>
      <div class="cr-ed-poster-note">
        <strong>27 → 1</strong>
        <p>由产品经理制定角色及业务规则，设计师负责页面与海报视觉。统一门店主视觉与信息布局，动态承载角色、文案和经营数据。模板复用是设计取舍，不是已测得的性能收益。</p>
      </div>

      <div class="cr-ed-franchise">
        <div class="cr-ed-subhead">
          <h3>加盟落地页 · 一期与最终版分板块对比</h3>
          <span>点击切换 4 大板块 · 点击图片可放大</span>
        </div>
        <div class="cr-ed-compare-toggle" data-interactive-toggle>
          <div class="cr-ed-toggle-bar">
            <div class="cr-it-tabs" role="group" aria-label="加盟落地页板块切换">${franchiseTabs}</div>
            <span class="cr-ed-toggle-badge" data-it-badge-el>${esc(franchiseStates[0].badge)}</span>
          </div>
          <div class="cr-it-stage cr-ed-toggle-stage">${franchiseSlides}</div>
        </div>
      </div>
    </section>

    <section class="cr-ed-section" id="cr-sec-delivery">
      <div class="cr-ed-head">
        <h2>一周设计周期，<br>从需求到交付</h2>
        <p class="cr-ed-lede">产品经理主导产品方案，我负责独立 UI/UX 设计，并使用 Codex、Antigravity 辅助素材探索、规范搭建与设计评审。</p>
      </div>
      <div class="cr-ed-process">
        <article><strong>理解需求</strong><p>梳理业务逻辑与目标。</p></article>
        <article><strong>探索初版</strong><p>在 Antigravity 中明确设计方向。</p></article>
        <article><strong>评审迭代</strong><p>AI 提出反馈，人工判断并修改。</p></article>
        <article><strong>Figma 交付</strong><p>设计定稿、规范与研发沟通。</p></article>
      </div>
      <div class="cr-ed-incident">
        <h3>上线后的问题响应</h3>
        <p>12 月 18 日，旧版商城二维码出现兼容异常。协同客服与研发跟进，统一客户回复、提供重新生成二维码的临时方案，约 14:40 修复后及时通知客服团队。</p>
      </div>
    </section>

    <section class="cr-ed-ending">
      <h2>下一次，从数据开始。</h2>
      <p>如果有更充分的时间，希望先通过用户调研和行为数据了解高频操作、访问路径及任务耗时，再确定设计优先级。本次没有可用的功能级行为分析，暂不将历史用户规模或短期变化归因于改版。</p>
    </section>
  </article>`;
}
