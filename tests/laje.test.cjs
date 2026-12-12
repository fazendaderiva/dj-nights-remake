const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const declarations=html.slice(html.indexOf('const CAST='),html.indexOf('function fmtTime('));
const mood=html.slice(html.indexOf('function lajeMood('),html.indexOf('function lajeStage('));
const {CAST,npcArt,lajeMood}=vm.runInNewContext(declarations+'\n'+mood+'\n({CAST,npcArt,lajeMood})');
test('a Laje distingue espera, frio, aquecimento, animação e silêncio',()=>{
  assert.equal(lajeMood('ready',75),'waiting');
  assert.equal(lajeMood('playing',39),'cold');
  assert.equal(lajeMood('playing',40),'warming');
  assert.equal(lajeMood('playing',62),'hot');
  assert.equal(lajeMood('silence',80),'silent');
});
test('o elenco tem retratos distintos e Rafa reage com expressão',()=>{
  assert.ok(Object.keys(CAST).length>=25);
  const cast=Object.keys(CAST).map(key=>npcArt(key));
  assert.equal(new Set(cast).size,cast.length);
  assert.ok(cast.every(svg=>svg.startsWith('<svg')));
  assert.notEqual(npcArt('rafa','up'),npcArt('rafa','down'));
  assert.doesNotMatch(html,/\$\{(?:seller|host)\.face\}/);
});
