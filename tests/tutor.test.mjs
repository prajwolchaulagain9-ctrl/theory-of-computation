import test from 'node:test'
import assert from 'node:assert/strict'
import { tutor } from '../lib/tutor.mjs'

const origin = 'http://127.0.0.1:8765'
test('Vercel accepts same-origin HTTPS only and reports missing deployment configuration', async()=>{
  const domain='theory-of-computation-nine.vercel.app'
  const hosted=(source,host=domain)=>new Request('https://'+host+'/tutor',{
    method:'POST',headers:{host,origin:source,'Content-Type':'application/json'},
    body:JSON.stringify({mode:'hint'})
  })
  const prod='https://'+domain
  assert.equal((await tutor(hosted(prod),'test-secret',reply('Hint'))).status,200)
  assert.match(await (await tutor(hosted(prod))).text(),/Vercel/)
  assert.equal((await tutor(hosted('http://'+domain))).status,403)
  assert.equal((await tutor(hosted('https://other.vercel.app'))).status,403)
  assert.equal((await tutor(hosted('https://other.vercel.app','other.vercel.app'))).status,403)
})
test('distinguishes client denial from credential rejection without exposing upstream text', async()=>{
  for (const [reason,status] of [['denied access',403],['retired',410],['quota',429],['invalid key',401]]) {
    const result = await tutor(request('ask'),'test-secret',async()=>Response.json({error:{message:reason+' test-secret'}},{status}))
    assert.equal(result.status,status)
    const body=await result.text()
    assert.doesNotMatch(body,/test-secret/)
    if(status===403) assert.match(body,/NVIDIA/)
  }
})
const request = (mode, source=origin,extra={}) => new Request(origin+'/tutor', {
  method:'POST', headers:{host:'127.0.0.1:8765',origin:source,'Content-Type':'application/json'},
  body:JSON.stringify({mode,...extra})
})
test('feedback uses a focused exercise and never returns the request as feedback',async()=>{
  const input={problem:'Partition {1,5,6,10}. Give a witness and explain how you chose the target.',response:'someting',lesson:['Unrelated graph notes'],reference:'The total is 22.'}
  const run=content=>tutor(request('feedback',origin,input),'test-secret',async(url,opts)=>{
    const prompt=JSON.parse(opts.body).messages[1].content
    assert.ok(prompt.includes(input.problem) && prompt.includes(input.response))
    assert.doesNotMatch(prompt,/Unrelated graph notes|"mode"|The total is 22/)
    return reply(content)(url,opts)
  })
  const echo=JSON.stringify({mode:'feedback',...input},null,2)
  for(const text of [echo,'```json\n'+echo+'\n```','Here is the request: '+echo]){
    const result=await run(text)
    assert.equal(result.status,502)
    assert.doesNotMatch(await result.text(),/someting|graph notes/)
  }
  assert.deepEqual(await (await run('{"feedback":"Try adding the numbers."}')).json(),{text:'Try adding the numbers.'})
  assert.equal((await run('{1,10} and {5,6} each total 11.')).status,200)
})
const reply = content => async (_, options) => {
  assert.equal(_, 'https://integrate.api.nvidia.com/v1/chat/completions')
  assert.equal(JSON.parse(options.body).model, 'nvidia/nemotron-3.5-lightning-30b-a3b')
  assert.equal(options.headers.Authorization, 'Bearer test-secret')
  return Response.json({choices:[{message:{content}}]})
}
test('rejects foreign origins and missing keys',async()=>{
  assert.equal((await tutor(request('ask','https://example.org'))).status,403)
  assert.equal((await tutor(request('ask'))).status,503)
})
test('feedback, quizzes and invalid output',async()=>{
  const run = (mode,text) => tutor(request(mode),'test-secret',reply(text))
  assert.deepEqual(await (await run('feedback','Good')).json(),{text:'Good'})
  const quiz={question:'Choose',options:['A','B','C','D'],correct:2,explanation:'Example'}
  assert.deepEqual(await (await run('quiz',JSON.stringify(quiz))).json(),quiz)
  assert.equal((await run('quiz','{}')).status,502)
  assert.equal((await run('ask','test-secret')).status,502)
})
