import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const url='http://127.0.0.1:4198'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
for(const width of [320,360,375,390,430,540,600,768,1024,1280]){
 const p=await browser.newPage({viewport:{width,height:width===320?568:820},hasTouch:true,isMobile:width<=768})
 await p.goto(url)
 await p.waitForTimeout(450)
 const info=await p.evaluate(()=>{
  const a=document.querySelector('#aiLaunch').getBoundingClientRect(),b=document.querySelector('.hero-lens-actions a').getBoundingClientRect()
  return [a.right>b.left&&a.left<b.right&&a.bottom>b.top&&a.top<b.bottom,document.documentElement.scrollWidth-innerWidth]
 })
 console.log(width,info)
 assert.deepEqual(info,[false,0])
 await p.close()
}
const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
await p.goto(url)
await p.route('**/api/assistant',async route=>{
 await new Promise(r=>setTimeout(r,1000))
 await route.fulfill({json:{strength:'test previous',gap:'test',question:'test',sources:[]}})
})
await p.tap('[data-sample-jd="erp-ui"]')
await p.tap('#aiGenerate')
await p.locator('#jdInput').fill('新的岗位')
await p.waitForTimeout(1250)
assert.equal(await p.innerText('#aiAnalysis'),'')
assert.equal(await p.locator('#aiReport').isVisible(),false)
console.log('discard stale report OK')
}finally{await browser.close()}
