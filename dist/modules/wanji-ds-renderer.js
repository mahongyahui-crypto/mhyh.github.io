const V = '20261224-v60.22';

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function zoomAttrs(mode, src, alt, caption) {
  if (mode === 'page') {
    return `data-lightbox-trigger data-lightbox-src="${esc(src)}" data-lightbox-alt="${esc(alt)}" data-lightbox-caption="${esc(caption || alt)}"`;
  }
  return `data-cr-zoom="${esc(src)}" data-cr-alt="${esc(alt)}" data-cr-caption="${esc(caption || alt)}"`;
}

export function renderWanjiDesignSystem(options = {}) {
  const prefix = options.prefix || '';
  const mode = options.mode || 'modal';
  const base = `${prefix}assets/cases/wanji-miniprogram/`;

  const imgBtn = (file, alt, caption = '') => {
    const src = `${base}${file}?v=${V}`;
    if (mode === 'page') {
      return `<button type="button" class="cr-ds-zoom" ${zoomAttrs(mode, src, alt, caption || alt)} aria-label="放大查看：${esc(alt)}">
        <img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" />
      </button>`;
    }
    return `<a class="cr-ds-zoom" href="${esc(src)}" target="_blank" rel="noopener" aria-label="新窗口查看原图：${esc(alt)}">
      <img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" />
    </a>`;
  };

  const baselineSrc = `${base}design-baseline.webp?v=20261223-v60.10`;
  const baselineAction = mode === 'page'
    ? `<button type="button" class="cr-ds-baseline-link" ${zoomAttrs(mode, baselineSrc, '万机管家小程序完整 Figma 设计基线', '完整 Figma 设计基线原图（402×874 栅格 / 14 色 / 12 套字阶 / 间距圆角阴影）')}>查看完整 Figma 设计基线原图 ↗</button>`
    : `<a class="cr-ds-baseline-link" href="${esc(baselineSrc)}" target="_blank" rel="noopener">查看完整 Figma 设计基线原图 ↗</a>`;

  return `<div class="cr-ds" aria-label="万机小程序设计体系四层结构">

    <!-- 1. Foundation -->
    <div class="cr-ds-layer cr-ds-layer--first">
      <div class="cr-ds-layer-head">
        <h4>基础设计规范</h4>
        ${baselineAction}
      </div>

      <div class="cr-ds-palette-brand" aria-label="品牌色变量">
        <div class="cr-ds-swatch"><i style="--c:#FFB237"></i><div><b>品牌暖金</b><span>#FFB237</span></div></div>
        <div class="cr-ds-swatch"><i style="--c:#FF6B2C"></i><div><b>板块暖橙</b><span>#FF6B2C</span></div></div>
        <div class="cr-ds-swatch"><i style="--c:#FFF3CC"></i><div><b>暖金浅底</b><span>#FFF3CC</span></div></div>
        <div class="cr-ds-swatch"><i style="--c:#A26405"></i><div><b>暖金深字</b><span>#A26405</span></div></div>
        <div class="cr-ds-swatch"><i style="--c:#7A3E00"></i><div><b>光泽深棕</b><span>#7A3E00</span></div></div>
      </div>

      <div class="cr-ds-palette-semantic" aria-label="中性色与语义色变量">
        <div class="cr-ds-swatch"><i style="--c:#F5F4F6"></i><div><b>页面灰</b><span>#F5F4F6</span></div></div>
        <div class="cr-ds-swatch"><i style="--c:#FFFFFF"></i><div><b>纯白卡</b><span>#FFFFFF</span></div></div>
        <div class="cr-ds-swatch"><i style="--c:#F7F8FA"></i><div><b>次级浅底</b><span>#F7F8FA</span></div></div>
        <div class="cr-ds-swatch"><i style="--c:#ECEEF2"></i><div><b>分割线</b><span>#ECEEF2</span></div></div>
        <div class="cr-ds-swatch"><i style="--c:#1B1C1C"></i><div><b>主标题</b><span>#1B1C1C</span></div></div>
        <div class="cr-ds-swatch"><i style="--c:#4E5969"></i><div><b>正文</b><span>#4E5969</span></div></div>
        <div class="cr-ds-swatch"><i style="--c:#86909C"></i><div><b>辅助灰</b><span>#86909C</span></div></div>
        <div class="cr-ds-swatch"><i style="--c:#1677FF"></i><div><b>交互蓝</b><span>#1677FF</span></div></div>
        <div class="cr-ds-swatch"><i style="--c:#E53935"></i><div><b>警示红</b><span>#E53935</span></div></div>
      </div>

      <div class="cr-ds-tokens-split">
        <div class="cr-ds-type">
          <div class="cr-ds-micro-head"><span>字体与数字体系</span><span>PingFang SC · 12 套字阶</span></div>
          <div class="cr-ds-num-hero">639,142.50</div>
          <div class="cr-ds-type-row"><span>18 px</span><strong style="font-size:18px;font-weight:650">经营概况 · 页面主标题</strong></div>
          <div class="cr-ds-type-row"><span>16 px</span><strong style="font-size:16px;font-weight:600">机器管理 · 模块标题</strong></div>
          <div class="cr-ds-type-row"><span>14 px</span><strong style="font-size:14px;font-weight:500">快速录入 · 正文与操作</strong></div>
          <div class="cr-ds-type-row"><span>12 px</span><strong style="font-size:12px;font-weight:400;color:#4E5969">销售金额（元）· 指标标签</strong></div>
          <div class="cr-ds-type-row"><span>10 px</span><strong style="font-size:10px;font-weight:400;color:#86909C">辅助说明与次级角标</strong></div>
        </div>

        <div class="cr-ds-geometry">
          <div class="cr-ds-micro-head"><span>栅格与 4px 基线间距</span><span>402 × 874 px · 12 px 安全边距</span></div>
          <div class="cr-ds-space-list">
            <div class="cr-ds-space-item"><span>4</span><i style="--s:4"></i></div>
            <div class="cr-ds-space-item"><span>8</span><i style="--s:8"></i></div>
            <div class="cr-ds-space-item"><span>12</span><i style="--s:12"></i></div>
            <div class="cr-ds-space-item"><span>16</span><i style="--s:16"></i></div>
            <div class="cr-ds-space-item"><span>24</span><i style="--s:24"></i></div>
          </div>

          <div class="cr-ds-micro-head cr-ds-micro-head--sub"><span>整数圆角与层级投影</span><span>4 / 8 / 12 / 20 / 999 px</span></div>
          <div class="cr-ds-radius-grid">
            <div><b style="--r:4px"></b><span>4</span></div>
            <div><b style="--r:8px"></b><span>8</span></div>
            <div><b style="--r:12px"></b><span>12</span></div>
            <div><b style="--r:20px"></b><span>20</span></div>
            <div><b style="--r:999px"></b><span>999</span></div>
          </div>
          <div class="cr-ds-shadow-grid" aria-label="投影层级示意">
            <div class="cr-ds-shadow-chip cr-ds-shadow-chip--1">卡片轻影</div>
            <div class="cr-ds-shadow-chip cr-ds-shadow-chip--2">悬浮导航</div>
            <div class="cr-ds-shadow-chip cr-ds-shadow-chip--3">弹窗高亮</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. UI Components -->
    <div class="cr-ds-layer">
      <div class="cr-ds-layer-head">
        <h4>通用组件体系</h4>
        <span>Figma 真实组件库 · 按钮 / 导航 / 指标 / 业务卡片 / 图标</span>
      </div>

      <div class="cr-ds-comp-layout">
        <div class="cr-ds-comp-left">
          <figure class="cr-ds-specimen">
            <figcaption>主操作按钮状态（Default / Pressed / Disabled）</figcaption>
            ${imgBtn('comp-button.webp', 'Glossy Gold Button 按钮三态组件', '主按钮状态规范：Default / Pressed / Disabled')}
          </figure>
          <figure class="cr-ds-specimen">
            <figcaption>统计指标、板块标题与结算入口组件</figcaption>
            ${imgBtn('comp-stats.webp', '机器统计指标卡、板块标题与结算入口组件', '统计指标卡与板块组件规范')}
          </figure>
        </div>
        <figure class="cr-ds-specimen cr-ds-comp-right">
          <figcaption>底部导航五态切换</figcaption>
          ${imgBtn('comp-tabbar.webp', '小程序底部导航栏五态切换组件', '底部导航栏 5 态组件（首页 / 库存 / 开单 / 统计 / 我的）')}
        </figure>
      </div>

      <div class="cr-ds-comp-bottom">
        <figure class="cr-ds-specimen">
          <figcaption>双色门店业务图标（Color / Gray 矢量规范）</figcaption>
          ${imgBtn('comp-store-icons.webp', '10 组 33×33 双色门店业务图标组件', '10 组双色业务图标：进货、卖货、打印、销售、保修等')}
        </figure>
        <figure class="cr-ds-specimen">
          <figcaption>上游货源业务卡片</figcaption>
          ${imgBtn('comp-upstream-card.webp', '上游货源业务卡片组件', '上游货源业务卡片组件')}
        </figure>
      </div>
    </div>

    <!-- 3. Business Visual System -->
    <div class="cr-ds-layer">
      <div class="cr-ds-layer-head">
        <h4>业务视觉体系</h4>
        <span>六档会员视觉对应关系 · 图标体系 · 到期动效细节</span>
      </div>

      <div class="cr-ds-biz-grid">
        <div class="cr-ds-biz-left">
          <figure class="cr-ds-specimen">
            <figcaption>六档流光会员卡与对应等级标签</figcaption>
            <div class="cr-ds-member-pair">
              ${imgBtn('member-cards.webp', '六档流光质感会员卡设计', '六档流光会员卡体系')}
              ${imgBtn('member-tags.webp', '六档会员等级标签', '与会员卡一一对应的六档等级标签')}
            </div>
          </figure>
          <figure class="cr-ds-specimen">
            <figcaption>个人中心业务与工具图标矩阵</figcaption>
            ${imgBtn('profile-icons.webp', '个人中心业务与常用工具图标矩阵', '个人中心多场景图标规范')}
          </figure>
        </div>

        <div class="cr-ds-biz-right">
          <div class="cr-ds-specimen-head">
            <span>会员到期动效弹窗</span>
            <a href="${esc(`${base}member-expiry-demo.html?v=20261224-v60.19`)}" target="_blank" rel="noopener">新窗口体验 ↗</a>
          </div>
          <div class="cr-ds-motion-box">
            <iframe src="${esc(`${base}member-expiry-demo.html?v=20261224-v60.19`)}" title="会员到期情感化动效弹窗" loading="lazy" scrolling="no"></iframe>
          </div>
        </div>
      </div>
    </div>

    <!-- 4. Design in Practice -->
    <div class="cr-ds-layer">
      <div class="cr-ds-layer-head">
        <h4>实际页面应用</h4>
        <span>规范与组件在开单、统计与个人中心界面中的局部落地</span>
      </div>

      <div class="cr-ds-practice-grid">
        <figure class="cr-ds-practice-item">
          <div class="cr-ds-practice-shot">${imgBtn('practice-order.webp', '开单页局部：分类筛选、双列录入卡片与圆角间距落地', '开单页局部：标签筛选与高频入库入口')}</div>
          <figcaption><b>开单 · 筛选与双列操作卡</b><span>分类标签、12px 圆角与语义高亮落地</span></figcaption>
        </figure>
        <figure class="cr-ds-practice-item">
          <div class="cr-ds-practice-shot">${imgBtn('practice-stats.webp', '统计页局部：实时指标卡、数字字阶与晒晒经营入口落地', '统计页局部：数据指标卡与数字层级')}</div>
          <figcaption><b>统计 · 指标卡与数字层级</b><span>统计组件、等宽数字与暖金主色落地</span></figcaption>
        </figure>
        <figure class="cr-ds-practice-item">
          <div class="cr-ds-practice-shot">${imgBtn('practice-profile.webp', '个人中心局部：流光钻卡、业务菜单与工具图标落地', '个人中心局部：会员卡与业务图标体系落地')}</div>
          <figcaption><b>个人中心 · 会员与图标体系</b><span>流光会员卡、列表分组与双色图标落地</span></figcaption>
        </figure>
      </div>
    </div>

  </div>`;
}
