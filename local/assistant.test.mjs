import test from 'node:test';
import assert from 'node:assert/strict';
import {answer} from './assistant.mjs';
const run=(data,send)=>answer(data,'test-value',new AbortController().signal,send);
const success=value=>Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify(value)}}]});
test('only published portfolio links and public facts, never private fields or arbitrary URLs',async()=>{
  const result=await run({mode:'chat',message:'介绍ERP',history:[{question:'项目',answer:'ERP'}]},async(url,init)=>{
    assert.equal(url,'https://api.deepseek.com/chat/completions');
    const req=JSON.parse(init.body);
    assert.equal(req.model,'deepseek-flash');
    assert.equal(req.messages.length,2);
    assert.doesNotMatch(init.body,/test-value|@qq.com|enterprise-finance|review-only/);
    assert.equal(JSON.parse(req.messages[1].content).过往对话.length,1);
    return success({answer:'示例',sources:['wanji-erp','private-mall','https://example.org/'],extra:'ignored'});
  });
  assert.deepEqual(result.body,{answer:'示例',sources:[{title:'企业级 ERP 视觉升级',href:'/projects/wanji-erp/'}]});
});
test('report uses the local scoring engine and cannot replace its score',async()=>{
  const jd='要求 3 年以上 UI 设计经验，负责 ERP 后台与 Figma 组件库。';
  const result=await run({mode:'report',jd,score:1234},async(url,init)=>{
    const content=JSON.parse(JSON.parse(init.body).messages[1].content);
    assert.equal(content.岗位描述,jd);
    assert.notEqual(content.本地规则参考.分数,1234);
    return success({strength:'一',gap:'二',question:'三',score:1234});
  });
  assert.equal(result.status,200);
  assert.equal(result.body.score,100);
  const follow=await run({mode:'chat',jd,message:'你刚才说的是什么？',report:result.body},async(url,init)=>{
    const content=JSON.parse(JSON.parse(init.body).messages[1].content);
    assert.equal(content.上次解读供追问参考.待核实,'二');
    return success({answer:'项目经验'});
  });
  assert.equal(follow.status,200);
});
test('reject invalid inputs before calling the provider',async()=>{
  for(const data of [{mode:'report',jd:''},{mode:'chat',message:'a'.repeat(601)},{mode:'other'},null]){
    assert.equal((await run(data,()=>assert.fail())).status,400);
  }
});
test('upstream errors are sanitized, missing output and timeouts are failures',async()=>{
  const data={mode:'chat',message:'你好'};
  for(const status of [401,402,429,500]){
    const result=await run(data,async()=>new Response('secret',{status}));
    assert.equal(result.status,status);
    assert.doesNotMatch(result.body.error,/secret/);
  }
  assert.equal((await run(data,async()=>success({answer:''}))).status,502);
  assert.equal((await run(data,async()=>{throw Error()})).status,504);
});
test('confirmed Harper Q&As (core strengths + AI Skill 85%) and new fallback are embedded without drafts',async()=>{
  let systemPrompt='';
  const result=await run({mode:'chat',message:'她怎么把设计规范做成 AI Skill？'},async(url,init)=>{
    const req=JSON.parse(init.body);
    systemPrompt=req.messages[0].content;
    return success({answer:'已确认回答',sources:['wanji-ui-skill']});
  });
  assert.equal(result.status,200);
  assert.match(systemPrompt,/2000\+ 存量企业客户/);
  assert.match(systemPrompt,/1 周内搭出 UI 基线/);
  assert.match(systemPrompt,/组件使用率达到 85%/);
  assert.match(systemPrompt,/双向迭代机制/);
  assert.match(systemPrompt,/这部分在作品集里没有写，你可以直接联系雅卉问。/);
  assert.doesNotMatch(systemPrompt,/公开资料未说明/);
  assert.doesNotMatch(systemPrompt,/当事人不懂法律流程|订单处理层级乱|大按钮强对比/);
});
test('AI orchestration platform Q&As and factual boundaries are merged and source-allowlisted',async()=>{
  let systemPrompt='';
  const result=await run({mode:'chat',message:'这个平台已经完全自动化了吗？'},async(url,init)=>{
    const req=JSON.parse(init.body);
    systemPrompt=req.messages[0].content;
    return success({answer:'没有。',sources:['ai-ticket-platform']});
  });
  assert.equal(result.status,200);
  assert.deepEqual(result.body.sources,[{title:'AI 协作与任务调度平台',href:'/projects/ai-ticket-platform/'}]);
  assert.match(systemPrompt,/AI 协作与任务调度平台/);
  assert.match(systemPrompt,/Muse 的电脑控制能力/);
  assert.match(systemPrompt,/并非自研独立模型 API 调度框架/);
  assert.match(systemPrompt,/没有完全自动化/);
  assert.match(systemPrompt,/没有经过长期统计的量化效率数据/);
  assert.match(systemPrompt,/电脑控制需要频繁授权/);
  assert.match(systemPrompt,/这些并非已实现功能/);
  assert.match(systemPrompt,/程序实现由 AI 辅助完成/);
  assert.match(systemPrompt,/暂无更精确工时统计/);
});
test('recycling-order-app Q&As and factual boundaries are merged and source-allowlisted',async()=>{
  let systemPrompt='';
  const result=await run({mode:'chat',message:'回收接单侠这个项目她负责什么？'},async(url,init)=>{
    const req=JSON.parse(init.body);
    systemPrompt=req.messages[0].content;
    return success({answer:'由产品经理提供基础方案与原型，雅卉负责 UI/UX 设计与交互优化。',sources:['recycling-order-app']});
  });
  assert.equal(result.status,200);
  assert.deepEqual(result.body.sources,[{title:'二手数码线索交易平台',href:'/projects/recycling-order-app/'}]);
  assert.match(systemPrompt,/二手数码线索交易平台/);
  assert.match(systemPrompt,/3,000\+/);
  assert.match(systemPrompt,/2 天完成完整设计交付/);
  assert.match(systemPrompt,/成交与 ERP 入库解耦/);
  assert.match(systemPrompt,/实际回收机型差异核对/);
  assert.match(systemPrompt,/非本人手工建模/);
});
