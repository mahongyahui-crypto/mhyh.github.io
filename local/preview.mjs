import { createServer } from 'node:http';
import { readFile, realpath } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
const root = await realpath(fileURLToPath(new URL('../dist/',import.meta.url)));
const port = Number(process.env.PORT || 4198);
const host = '127.0.0.1:'+port;
const types = {'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.svg':'image/svg+xml','.woff2':'font/woff2','.ttf':'font/ttf','.otf':'font/otf','.mp4':'video/mp4','.json':'application/json','.avif':'image/avif'};
let key = process.env.DEEPSEEK_API_KEY?.trim() || '';
let calls = [], count = 0;
const server = createServer(async (req,res)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Cross-Origin-Resource-Policy','same-origin');
  function json(code,data) {
    res.writeHead(code,{'Content-Type':'application/json;charset=utf-8'});
    res.end(JSON.stringify(data));
  }
  if(req.headers.host !== host) return json(403,{error:'请使用本机地址打开。'});
  try {
    const path = decodeURIComponent(new URL(req.url,'http://'+host).pathname);
    if(req.method==='GET' || req.method==='HEAD'){
      if(path==='/api/status') return json(200,{configured:Boolean(key)});
      if(path==='/setup'){
        const nonce = randomUUID();
        res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-"+nonce+"'; connect-src 'self'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'");
        res.setHeader('Content-Type','text/html;charset=utf-8');
        return res.end((await readFile(new URL('./setup.html',import.meta.url),'utf8')).replace('NONCE',nonce));
      }
      const file = await realpath(resolve(root,'.'+(path.endsWith('/')?path+'index.html':path)));
      const mime = types[extname(file)];
      if(!file.startsWith(root+sep) || !mime) return json(404,{});
      const bytes = await readFile(file);
      res.writeHead(200,{'Content-Type':mime,'Content-Length':bytes.length});
      return res.end(bytes);
    }
    if(req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json') return json(403,{error:'请从本机预览页面操作。'});
    let raw='';
    req.setEncoding('utf8');
    for await (const chunk of req){raw+=chunk;if(raw.length>32000) return json(413,{error:'内容过长，请精简后重试。'});}
    let data;
    try {data=JSON.parse(raw)}catch{return json(400,{error:'请检查提交内容。'})}
    if(path==='/api/setup'){
      const candidate = data?.key;
      if(candidate===''){key='';return json(200,{message:'已断开。可重新输入密钥。'})}
      if(typeof candidate!=='string'|| !/^[!-~]{16,200}$/.test(candidate)) return json(400,{error:'请粘贴完整的 API Key。'});
      const reply=await fetch('https://api.deepseek.com/user/balance',{headers:{Authorization:'Bearer '+candidate},signal:AbortSignal.timeout(12000),redirect:'error'});
      if(!reply.ok) return json(400,{error:reply.status===401?'密钥无效，请检查是否完整。':'暂时无法验证，请稍后重试。'});
      if(!(await reply.json()).is_available) return json(402,{error:'API 账户无可用余额，请到开放平台检查后重试。'});
      key=candidate;
      return json(200,{message:'验证通过。可以返回个人站体验 AI 分身和岗位解读。'});
    }
    if(path!=='/api/assistant') return json(404,{});
    if(!key) return json(503,{error:'尚未连接 DeepSeek，请先在本机配置密钥。'});
    calls=calls.filter(t=>Date.now()-t<60000);
    if(calls.length>=8 || count>=40) return json(429,{error:count>=40?'本次预览已达 40 次上限，请重启本地服务。':'请求过于频繁，请一分钟后重试。'});
    const { answer } = await import('./assistant.mjs');
    const controller=new AbortController();
    res.on('close',()=>controller.abort());
    calls.push(Date.now()); count++;
    const result=await answer(data,key,controller.signal);
    return json(result.status,result.body);
  }catch(e){
    if(!res.headersSent) json(e.code==='ENOENT'?404:502,{error:'连接失败，请检查网络并重试。'});
  }
});
server.listen(port,'127.0.0.1',()=>console.log('http://'+host+'/setup'));
