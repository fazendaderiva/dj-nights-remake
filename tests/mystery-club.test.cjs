const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const {mysteryAct,mysteryGoal,mysteryAward,mysteryScore,mysteryWon}=vm.runInNewContext(src.slice(src.indexOf('const MYSTERY_ID='),src.indexOf('function mysteryCue('))+'\n({mysteryAct,mysteryGoal,mysteryAward,mysteryScore,mysteryWon})');
const h={id:'house1',genre:'house',energy:4,power:4},d={id:'dnb1',genre:'dnb',energy:4,power:4},x={id:'hardcore2',genre:'hardcore',energy:7,power:4};
const state={from:'house',favorite:h.id,gap:['trance1',d.id],played:[h.id,d.id]};
test('cada ato tem duas faixas; abertura contida e mudança contínua dão os primeiros selos',()=>{
 assert.deepEqual(Array.from({length:6},(_,i)=>mysteryAct(i)),[0,0,1,1,2,2]);
 assert.ok(mysteryGoal(0,h,state));assert.ok(!mysteryGoal(0,x,state));
 assert.ok(mysteryGoal(1,d,state));assert.ok(!mysteryGoal(1,h,state));
 assert.ok(!mysteryGoal(1,d,{...state,from:null}));
});
test('o último selo aceita um disco forte inédito ou um bis espaçado',()=>{
 assert.ok(mysteryGoal(2,x,state));assert.ok(!mysteryGoal(2,x,{...state,played:[x.id]}));
 assert.ok(mysteryGoal(2,h,state));assert.ok(!mysteryGoal(2,h,{...state,gap:[d.id]}));
 assert.ok(!mysteryGoal(2,d,state));
});
test('cada selo dá bônus uma vez e o título exige os três além dos medidores',()=>{
 assert.ok(mysteryAward([true,false,false],1,true));assert.ok(!mysteryAward([true,true,false],1,true));
 assert.equal(mysteryScore(d,1,h.id,[],true)-mysteryScore(d,1,h.id,[]),10);
 assert.ok(mysteryWon(74,64,74,[true,true,true]));
 assert.ok(!mysteryWon(100,90,74,[true,false,true]));
 assert.ok(!mysteryWon(73.9,68,74,[true,true,true]));
 assert.ok(!mysteryWon(90,63.9,74,[true,true,true]));
});
