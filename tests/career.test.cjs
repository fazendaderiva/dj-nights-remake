const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const {careerPlan,venuePayout,newState}=vm.runInNewContext(
 'const GENRES={house:{},trance:{},dnb:{},hardcore:{}};'+cut('const WEEK=','const SELLERS=')+
 cut('function rng(','/* A carreira nunca importa')+cut('const CLUBS_FOR_INVITE=','function priceOf(')+
 '\n({careerPlan,venuePayout,newState})');
const packed=()=>Object.assign(newState('DJ Teste'),{pack:['house1','trance1','dnb1'],owned:['house1','trance1','dnb1']});
const club=(s,n)=>s.venues.find(v=>v.id==='club'+n);
test('carreira nova sugere loja, maleta e descanso sem consumir recursos',()=>{
 const s=newState('DJ Teste'),before=JSON.stringify(s);
 assert.equal(careerPlan(s).target,'shop-house');assert.equal(JSON.stringify(s),before);
 s.phase='night';assert.equal(careerPlan(s).kind,'rest');
 s.owned=['house1','trance1','dnb1'];assert.equal(careerPlan(s).kind,'pack');
 s.pack=s.owned.slice();s.energy=5;assert.equal(careerPlan(s).kind,'rest');
});
test('agenda respeita dia, respeito mínimo e convite, incluindo clubes fora da sequência ilustrada',()=>{
 const s=packed();
 assert.equal(careerPlan(s).target,'club1');
 assert.match(careerPlan(s).line,/hoje à noite/);
 s.day=2;s.phase='night';assert.equal(careerPlan(s).target,'house1');
 assert.match(careerPlan(s).line,/9 de respeito/);
 s.invites=['club2','club9'];assert.equal(careerPlan(s).target,'club2');
 assert.match(careerPlan(s).line,/portas abertas/);
 club(s,2).successes=1;assert.equal(careerPlan(s).target,'club9');
});
test('domingo aponta a segunda da próxima semana sem adiantar o relógio',()=>{
 const s=packed();s.day=7;s.phase='night';s.respect=20;club(s,7).successes=1;
 assert.match(careerPlan(s).line,/amanhã \(segunda\)/);
 assert.equal(careerPlan(s).target,'club1');assert.equal(s.day,7);
});
test('cinco clubes distintos liberam a reta final sem exigir respeito e título sobrevive à agenda',()=>{
 const s=packed();
 s.venues.find(v=>v.id==='house1').successes=12;
 for(const n of [1,3,6,8])club(s,n).successes=4;
 assert.equal(careerPlan(s).wins,4);assert.equal(careerPlan(s).invited,false);
 club(s,9).successes=1;s.day=5;
 assert.equal(careerPlan(s).target,'mystery');assert.match(careerPlan(s).line,/amanhã \(sábado\)/);
 s.day=6;assert.match(careerPlan(s).line,/hoje à noite/);
 s.won=true;assert.equal(careerPlan(s).kind,'title');
});
test('o teto do cachê anunciado usa o mesmo cálculo do pagamento',()=>{
 assert.equal(venuePayout(650,true,100,100),1176);
 assert.equal(venuePayout(650,true,71,100),1005);
 assert.equal(venuePayout(650,false,100,100),117);
});
