const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const {betaPair,betaCandidate,betaScore}=vm.runInNewContext(src.slice(src.indexOf('const BETA_ID='),src.indexOf('function betaBoard('))+'\n({betaPair,betaCandidate,betaScore})');
test('Beta Version só reconhece pares inéditos entre gêneros diferentes',()=>{
 const pair=betaPair('house','trance');
 assert.equal(pair,betaPair('trance','house'));
 assert.equal(betaPair('dnb','dnb'),null);
 assert.equal(betaPair('house',null),null);
 assert.equal(betaCandidate('trance','house',[pair],true),null);
 assert.equal(betaCandidate('dnb','hardcore',[pair],true),'dnb|hardcore');
 assert.equal(betaCandidate('dnb','hardcore',[pair],false),null);
});
test('três gêneros permitem fechar o circuito sem exigir um quarto disco',()=>{
 const mix=['house','trance','dnb','house'],links=[];
 for(let i=1;i<mix.length;i++){
  const pair=betaCandidate(mix[i-1],mix[i],links,true);
  assert.ok(pair);links.push(pair);
 }
 assert.equal(links.length,3);
});
test('uma ligação inédita dá bônus sem retirar os pontos de quem repete o par',()=>{
 const t={id:'dnb1',genre:'dnb',power:4,energy:4};
 assert.equal(betaScore(t,'dnb|house','house1',[])-betaScore(t,null,'house1',[]),10);
 assert.ok(betaScore(t,null,t.id,[t.id])<betaScore(t,null,'house1',[]));
});
