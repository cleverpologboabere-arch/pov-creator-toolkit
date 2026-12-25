const fs=require('node:fs')
const assert=require('node:assert/strict')
const test=require('node:test')
const html=fs.readFileSync(__dirname+'/index.html','utf8')
const {plan,blank,demo,valid,script,words}=new Function(html.split('<script>')[1].split('</script>')[0]+';return {plan,blank,demo,valid,script,words}')()
test('empty draft',()=>assert.equal(plan(blank()).end,0))
test('spacing',()=>assert.equal(words(' one  two\nthree '),3))
test('timing across scenes',()=>{
 const p=demo()
 p.scenes.forEach(s=>s.voice='hello')
 assert.equal(plan(p).end,2)
 p.pace=60
 assert.equal(plan(p).end,3)
})
test('JSON round trip',()=>assert.ok(valid(JSON.parse(JSON.stringify(demo())))))
test('invalid plans',()=>{for(const patch of [{pace:0},{scenes:[]},{scenes:[{}]}])assert.ok(!valid({...demo(),...patch}))})
test('title and thumbnail options',()=>{assert.equal(plan(demo()).ideas.length,3);assert.equal(plan(demo()).thumbs.length,2)})
test('export includes direction and all narration',()=>{
 const p=demo();p.frame='9:16'
 const out=script(p)
 assert.match(out,/9:16/)
 for(const s of p.scenes)assert.ok(out.includes(s.voice)&&out.includes(s.shot))
})
