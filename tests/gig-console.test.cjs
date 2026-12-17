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
