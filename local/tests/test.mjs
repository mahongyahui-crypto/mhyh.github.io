import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import AxeBuilder from '@axe-core/playwright'
const browser=await chromium.launch({channel:'chrome',headless:true})
const url='http://127.0.0.1:4198'
try {
for (const [width,height] of [[1366,850],[390,844],[320,568],[640,420]]) {
 const context=await browser.newContext({viewport:{width,height},isMobile:width<500,hasTouch:width<500,reducedMotion:'reduce'})
 const p=await context.newPage()
 p.setDefaultTimeout(4500)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const click=async sel=> width<500?p.tap(sel):p.click(sel)
 const shot=async key=>p.screenshot({path:key+width+'.png'})
 const sent=[]
 let fail=false
 await p.route('**/api/assistant',async route=>{
  const args=route.request().postDataJSON(); sent.push(args)
  await new Promise(r=>setTimeout(r,250))
  if(fail) return route.fulfill({status:503,json:{error:'尚未连接 DeepSeek，请先在本机配置密钥。'}})
  const sources=[{title:'企业级 ERP 视觉升级',href:'/projects/wanji-erp/'}]
  return route.fulfill({json:args.mode==='report'?{strength:'她在企业级 ERP 项目中负责工作台、数据看板和库存列表的视觉升级，与岗位要求相符。',gap:'可进一步确认跨团队维护组件库的分工。',question:'你如何让研发团队复用设计基线？',sources}:{answer:'她在 ERP 项目中负责核心页面的视觉升级。',sources}})
 })
 await p.goto(url)
 await p.waitForTimeout(450)
 if(width>1000)await shot('home')
 await click('#aiLaunch')
 await shot('intro')
 if(width===390 || width===1366) {
  const results=await new AxeBuilder({page:p}).include('#aiChat').analyze()
  console.log('axe',results.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]))
 }
 await click('#aiPrompts button:first-child')
 await p.waitForSelector('#aiThread .ai-sources')
 await p.fill('#aiInput','请举一个例子')
 await p.press('#aiInput','Enter')
 await p.waitForFunction(()=>document.querySelectorAll('#aiThread .ai-sources').length===2)
 assert.equal(sent[1].history.length,1)
 await p.keyboard.press('Escape')
 await p.waitForTimeout(80)
 assert.equal(await p.evaluate(()=>document.activeElement.id),'aiLaunch')
 await click('[data-sample-jd="saas-product"]')
 await p.waitForSelector('#aiGenerate')
 await p.waitForTimeout(1150)
 const score=await p.innerText('#scoreValue')
 assert.equal(sent.length,2)
 await click('#aiGenerate')
 await p.waitForSelector('#aiFollow')
 await p.locator('#aiReport').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
 await shot('report')
 assert.equal(await p.innerText('#scoreValue'),score)
 await click('#aiFollow')
 await p.fill('#aiInput','还有什么需要确认？')
 await click('#aiSend')
 await p.waitForSelector('#aiThread .ai-mine')
 await p.waitForFunction(()=>!document.querySelector('#aiSend').disabled)
 assert.equal(sent[3].jd,sent[2].jd)
 assert.equal(sent[3].history.length,0)
 await click('#aiSwap')
 assert.equal(await p.locator('#aiThread .ai-mine').count(),2)
 await click('#aiClose')
 await click('[data-sample-jd="game-3d"]')
 assert.equal(await p.innerText('#aiAnalysis'),'')
 fail=true
 await click('#aiGenerate')
 await p.waitForSelector('#aiReportStatus a')
 await click('#aiLaunch')
 await p.fill('#aiInput','连接')
 await click('#aiSend')
 await p.waitForSelector('.ai-retry')
 fail=false
 await click('.ai-retry')
 await p.waitForFunction(()=>document.querySelectorAll('#aiThread .ai-sources').length===3)
 assert.equal(sent.at(-1).jd,'')
 await click('#aiClose')
 console.log(width,score,'errors',errors,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth))
 await context.close()
}
} finally {await browser.close()}
