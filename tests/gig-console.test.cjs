const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const {role,sort}=vm.runInNewContext(src.slice(src.indexOf('function consoleTrackRole('),src.indexOf('function toggleGigCrate('))+'\n({role:consoleTrackRole,sort:consoleCrateTracks})');
test('maleta distingue abertura, tocando, pausado, próximo e tocados, mesmo ao repetir um disco',()=>{
 const check=(phase,id,current,next,played,expected)=>assert.equal(role(id,current,next,played,phase).join(':'),expected);
 check('ready','a','a','b',[],'current:Abertura');
 check('playing','a','a','b',['a'],'current:Tocando');
 check('paused','a','a','b',['a'],'current:Pausado');
 check('playing','b','a','b',['b'],'next:Na fila');
 check('silence','c',null,null,['c'],'played:Já tocou');
 check('ready','c','a',null,[],':');
});
test('a grade ordena por gênero e energia sem mudar a ordem gravada da maleta',()=>{
 const genres={house:{},trance:{},dnb:{}},tracks=[
  {id:'t',genre:'trance',energy:3,tier:1},{id:'h2',genre:'house',energy:7,tier:1},
  {id:'h1',genre:'house',energy:3,tier:1},{id:'d',genre:'dnb',energy:5,tier:1}
 ];
 assert.equal(sort(tracks,genres).map(t=>t.id).join(','),'h1,h2,t,d');
 assert.equal(tracks.map(t=>t.id).join(','),'t,h2,h1,d');
});
const {position,reached}=vm.runInNewContext(src.slice(src.indexOf('function mixFaderPosition('),src.indexOf('function turntable('))+'\n({position:mixFaderPosition,reached:mixFaderReached})');
test('o cursor do crossfader fica entre os dois extremos da trilha',()=>{
 assert.equal(position(10,20,100),0);
 assert.equal(position(70,20,100),.5);
 assert.equal(position(200,20,100),1);
 assert.equal(position(0,0,0),.5);
});
test('a virada por arrasto só dispara ao alcançar o lado oposto',()=>{
 for(const side of [0,1])assert.equal(reached(side,.5),false);
 assert.equal(reached(0,.65),true);
 assert.equal(reached(1,.35),true);
 assert.equal(reached(0,0),false);
 assert.equal(reached(1,1),false);
});
const energy=vm.runInNewContext(src.slice(src.indexOf('function energyLights('),src.indexOf('function energyDisplay('))+'\nenergyLights');
test('a energia mantém os pontos reais e troca a cor nos limites 7 e 4',()=>{
 for(const [input,lit,band] of [[15,10,'high'],[10,10,'high'],[9,9,'high'],[7,7,'high'],[6,6,'mid'],[4,4,'mid'],[3,3,'low'],[1,1,'low'],[0,0,'low'],[-1,0,'low']]){
  assert.equal(energy(input).lit,lit);
  assert.equal(energy(input).band,band);
 }
});
const sleeve=vm.runInNewContext(src.slice(src.indexOf('function recordSleeve('),src.indexOf('function gigCrateDeck('))+'\nrecordSleeve');
test('cada edição tem desenho próprio e determinístico sem pedir imagens externas',()=>{
 const titles={house:'PULSO',trance:'ÓRBITA',dnb:'FREQUÊNCIA',hardcore:'RUÍDO'};
 for(const [genre,label] of Object.entries(titles)){
  const first=sleeve({genre,id:genre+'1'}),second=sleeve({genre,id:genre+'2'});
  assert.match(first,/<svg/);
  assert.ok(first.includes(label));
  assert.notEqual(first,second);
  assert.equal(first,sleeve({genre,id:genre+'1'}));
  assert.doesNotMatch(first,/<image|href=/i);
 }
});
