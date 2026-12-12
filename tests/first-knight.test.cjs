const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const {knightPlayState,knightScore}=vm.runInNewContext(src.slice(src.indexOf('const KNIGHT_ID='),src.indexOf('function knightReserve('))+'\n({knightPlayState,knightScore})');
test('a reserva só conta na quinta ou sexta faixa e não bloqueia os demais discos',()=>{
 for(let i=0;i<4;i++)assert.equal(knightPlayState('held','x','x',i),'early');
 for(let i=4;i<6;i++)assert.equal(knightPlayState('held','x','x',i),'testing');
 assert.equal(knightPlayState('held','x','y',4),'held');
 assert.equal(knightPlayState('none',null,'x',4),'none');
});
test('a surpresa não pode ser recuperada após tocar cedo, cortar ou já receber o bônus',()=>{
 for(const state of ['early','hit','cut'])assert.equal(knightPlayState(state,'x','x',5),state);
 assert.equal(knightPlayState('testing','x','y',5),'cut');
});
test('o disco-surpresa acrescenta pontos, sem diminuir a nota normal de quem toca sem reserva',()=>{
 const t={id:'dnb1',genre:'dnb',energy:4,power:4};
 const base=knightScore(t,false,'house1',[]);
 assert.equal(knightScore(t,true,'house1',[])-base,12);
 assert.ok(knightScore(t,false,t.id,[t.id])<base);
});
