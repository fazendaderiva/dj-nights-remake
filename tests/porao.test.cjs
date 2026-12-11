const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const a=html.indexOf('const PORAO_ID='),b=html.indexOf('function poraoAsk()',a);
const {poraoTrackScore:score,poraoStep:step,poraoReaction:reaction,poraoMood:mood}=vm.runInNewContext(html.slice(a,b)+'\n({poraoTrackScore,poraoStep,poraoReaction,poraoMood})');
const warm={id:'house1',genre:'house',energy:4,power:4};
const heavy={id:'hardcore3',genre:'hardcore',energy:10,power:5};
test('pesar cedo é pior; o mesmo disco forte funciona melhor no fim',()=>{
  assert.ok(score(warm,0,null,null,[])>=62);
  assert.ok(score(heavy,0,null,null,[])<48);
  assert.ok(score(heavy,5,'trance','t1',[])>=62);
  assert.ok(score(heavy,5,'trance','t1',[])>score(warm,5,'trance','t1',[]));
  assert.match(reaction(heavy,0,30)[0],/antes da hora/);
});
test('etapas do set avançam duas faixas por vez, e o silêncio é visível',()=>{
  assert.deepEqual([0,1,2,3,4,5].map(i=>step(i).label),['Chegada','Chegada','Esquenta','Esquenta','Pico','Pico']);
  assert.equal(mood('silence',85),'silent');
  assert.equal(mood('playing',68),'hot');
});
test('a regra de desgaste continua para disco repetido',()=>{
  assert.ok(score(warm,1,'house',warm.id,[warm.id])<score(warm,1,'trance','t1',[]));
});
