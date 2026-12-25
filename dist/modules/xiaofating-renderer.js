const V = '20261225-v60.26';

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

export function renderXftVisual(id, options = {}) {
  const prefix = options.prefix || '';
  const base = `${prefix}assets/cases/xiao-fa-ting/`;

  if (id === 'xft-flow') {
    return `<div class="cr-xft-flow" aria-label="小小法庭端到端业务流程与分支">
      <ol class="cr-xft-main-track">
        <li>
          <span class="cr-xft-role cr-xft-role--buyer">买方</span>
          <strong>拒绝两次发起</strong>
          <p>选争议 · 交首证</p>
        </li>
        <li>
          <span class="cr-xft-role cr-xft-role--seller">卖方</span>
          <strong>24h 举证</strong>
          <p>交质检与打包视频</p>
        </li>
        <li>
          <span class="cr-xft-role cr-xft-role--both">双边</span>
          <strong>1h 补证</strong>
          <p>期满自动开庭</p>
        </li>
        <li>
          <span class="cr-xft-role cr-xft-role--judge">7 位同行</span>
          <strong>盲投评判</strong>
          <p>填理由 · 多数票</p>
        </li>
        <li>
          <span class="cr-xft-role cr-xft-role--sys">系统</span>
          <strong>终局执行</strong>
          <p>自动生成售后单</p>
        </li>
      </ol>
      <div class="cr-xft-branches">
        <div class="cr-xft-branch">
          <span class="cr-xft-branch-tag">举证超时</span>
          <p>卖方 <b>24h</b> 未举证 → 跳过投票，自动判败。</p>
        </div>
        <div class="cr-xft-branch">
          <span class="cr-xft-branch-tag">唯一申诉</span>
          <p>败诉方 <b>24h</b> 内可申诉 1 次 → 复审即终局，客服不介入。</p>
        </div>
      </div>
    </div>`;
  }

  if (id === 'xft-ip-showcase') {
    const tiers = [
      {
        cls: 'trainee',
        name: '见习法官',
        meta: '考试 100 分 · 1 项权益',
        file: 'ip-1-trainee.webp'
      },
      {
        cls: 'formal',
        name: '正式法官',
        meta: '10 起 / ≥70% · 5 项权益',
        file: 'ip-2-formal.webp'
      },
      {
        cls: 'senior',
        name: '高级法官',
        meta: '50 起 / ≥75% · 6 项权益',
        file: 'ip-3-senior.webp'
      },
      {
        cls: 'core',
        name: '核心法官',
        meta: '200 起 / ≥80% · 8 项权益',
        file: 'ip-4-core.webp'
      }
    ];

    return `<div class="cr-xft-ip-wrap" aria-label="四级 3D 手机法官 IP 视觉进阶">
      <div class="cr-xft-ip-grid">
        ${tiers.map((t) => `<article class="cr-xft-ip-card cr-xft-ip-card--${t.cls}">
          <div class="cr-xft-ip-stage">
            <img src="${esc(`${base}${t.file}?v=${V}`)}" alt="${esc(t.name)} 3D 手机法官形象" loading="lazy" decoding="async" />
          </div>
          <div class="cr-xft-ip-info">
            <div class="cr-xft-ip-title"><strong>${esc(t.name)}</strong></div>
            <p class="cr-xft-ip-meta">${esc(t.meta)}</p>
          </div>
        </article>`).join('')}
      </div>
      <p class="cr-xft-ip-note">IP 方向由本人提出并结合 AI 生成素材，随四级主题色全页联动。</p>
    </div>`;
  }

  return '';
}
