#!/bin/zsh
cd "${0:A:h}"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v node >/dev/null; then
  echo '请先安装 Node.js 24 或以上版本。'
  exit 1
fi
if curl -fsS --max-time 2 http://127.0.0.1:4198/api/status 2>/dev/null | grep -q '"configured":'; then
  open http://127.0.0.1:4198/setup
  exit 0
fi
echo '请保持此窗口打开。按 Control+C 可停止服务并释放密钥。'
(sleep 1; open http://127.0.0.1:4198/setup) &
exec node local/preview.mjs
