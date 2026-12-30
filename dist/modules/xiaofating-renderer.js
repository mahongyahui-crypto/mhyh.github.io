const V = '20261230-v70.4';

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
          <strong>发起评理</strong>
          <p>协商无果 · 交首证</p>
        </li>
        <li>
          <span class="cr-xft-role cr-xft-role--seller">卖方</span>
          <strong>24h 举证</strong>
          <p>交质检与打包视频</p>
        </li>
        <li>
          <span class="cr-xft-role cr-xft-role--both">双方</span>
          <strong>1h 补证</strong>
          <p>补充材料 · 自动开庭</p>
        </li>
        <li>
          <span class="cr-xft-role cr-xft-role--judge">7 位同行</span>
          <strong>盲投评判</strong>
          <p>填理由 · 提交锁定</p>
        </li>
        <li>
          <span class="cr-xft-role cr-xft-role--sys">系统</span>
          <strong>初判公布</strong>
          <p>公布胜负与票数</p>
        </li>
        <li>
          <span class="cr-xft-role cr-xft-role--buyer">败诉方</span>
          <strong>同意或 24h 申诉</strong>
          <p>超时未申诉自动执行</p>
        </li>
        <li>
          <span class="cr-xft-role cr-xft-role--sys">系统</span>
          <strong>终局执行</strong>
          <p>自动生成售后单</p>
        </li>
      </ol>
      <div class="cr-xft-branches">
        <div class="cr-xft-branch">
          <span class="cr-xft-branch-tag">举证超时分支</span>
          <p>卖家 <b>24h</b> 未提交举证 → 跳过投票环节，系统自动判败。</p>
        </div>
        <div class="cr-xft-branch">
          <span class="cr-xft-branch-tag">唯一申诉规则</span>
          <p>初判公布后，败诉方 <b>24h</b> 内仅允许申诉 <b>1 次</b>；超时未申诉自动执行，复审结果即为终局。具体投票意见仅同行法官可见。</p>
        </div>
      </div>
    </div>`;
  }

  if (id === 'xft-role-matrix') {
    const rows = [
      ['发起评理', '提交首证 · 可撤销', '等待通知', '—'],
      ['卖家 24h 举证', '等待对方举证 · 倒计时', '提交质检/打包证据（超时自动判败）', '—'],
      ['双方 1h 补证', '补充材料 · 倒计时', '补充材料 · 倒计时', '—'],
      ['7 位同行盲投', '查看总进度', '查看总进度', '隐藏店名 · 盲审投票（投后解锁意见）'],
      ['初判公布', '看胜负与票数 · 败方可同意/申诉', '看胜负与票数 · 败方可同意/申诉', '查看完整票数与匿名意见'],
      ['二次申诉与复审', '败诉方 24h 内申诉 1 次', '败诉方 24h 内申诉 1 次', '复审评判（仅 1 次）'],
      ['终局执行', '同意处理或超时自动执行', '同意处理或超时自动执行', '只读复盘']
    ];
    return `<div class="cr-xft-matrix-wrap" aria-label="角色与阶段状态矩阵">
      <div class="cr-xft-matrix-scroll">
        <table class="cr-xft-matrix">
          <thead>
            <tr>
              <th scope="col">阶段</th>
              <th scope="col"><span class="cr-xft-role cr-xft-role--buyer">买家视角</span></th>
              <th scope="col"><span class="cr-xft-role cr-xft-role--seller">卖家视角</span></th>
              <th scope="col"><span class="cr-xft-role cr-xft-role--judge">法官视角</span></th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(([stage, buyer, seller, judge]) => `<tr>
              <th scope="row">${esc(stage)}</th>
              <td>${esc(buyer)}</td>
              <td>${esc(seller)}</td>
              <td>${esc(judge)}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p class="cr-xft-matrix-note">统一页面骨架按「角色 × 阶段」动态切换身份脱敏、倒计时、进度结果与底部操作权限；具体投票意见仅同行法官可见。</p>
    </div>`;
  }

  if (id === 'xft-ip-showcase') {
    const tiers = [
      {
        cls: 'trainee',
        name: '见习法官',
        meta: '准入考试 100 分 · 1 项权益',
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
            <img src="${esc(`${base}${t.file}?v=${V}`)}" alt="${esc(t.name)} 3D 手机法官形象" loading="eager" decoding="async" />
          </div>
          <div class="cr-xft-ip-info">
            <div class="cr-xft-ip-title"><strong>${esc(t.name)}</strong></div>
            <p class="cr-xft-ip-meta">${esc(t.meta)}</p>
          </div>
        </article>`).join('')}
      </div>
      <p class="cr-xft-ip-note">3D 手机法官形象与四级头像框由本人提出设计方向，借助 AI 辅助生成并统一落地。</p>
    </div>`;
  }

  return '';
}
