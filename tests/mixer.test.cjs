const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, '../index.html'), 'utf8');
const code = html.split('function mixGrade(')[1].split('function mixTimingLabel(')[0];
const grade = vm.runInNewContext('(function mixGrade(' + code.trim() + ')');
test('a automática mantém o som sem premiar a virada', () => {
  assert.equal(grade(0, 20, 120, true).party, 0);
});
test('corte cedo custa mais que uma virada adiantada', () => {
  assert.equal(grade(15, 20, 120, false).name, 'Corte cedo');
  assert.equal(grade(6, 20, 120, false).name, 'Virada adiantada');
});
test('só a janela certa e a batida dão bônus', () => {
  assert.equal(grade(2, 20, 120, false).name, 'Na batida');
  assert.equal(grade(2.25, 20, 120, false).name, 'Fora da batida');
  assert.ok(grade(2, 20, 120, false).party > 0);
  assert.ok(grade(2.25, 20, 120, false).party <= 0);
});
