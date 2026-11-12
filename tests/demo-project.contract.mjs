import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {initDemo, checkDemo} from '../scripts/demo-project.mjs';

const base = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../.local/tiny-demo-tests');
fs.mkdirSync(base, {recursive: true});
function fixture(t) {
  const parent = fs.mkdtempSync(path.join(base, 'case-'));
  t.after(() => {assert.equal(path.dirname(parent), base); fs.rmSync(parent, {recursive: true, force: true});});
  return path.join(parent, 'project');
}

test('project creation refuses a directory inside the published module', () => {
  const module = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const target = path.join(module, 'forbidden-project');
  assert.throws(() => initDemo(target, 'Forbidden', true), /outside the module/);
  assert.equal(fs.existsSync(target), false);
});
test('preview is read-only, apply creates three files and check preserves bytes', t => {
  const root = fixture(t);
  assert.equal(initDemo(root, 'Fixture').files.length, 3);
  assert.equal(fs.existsSync(root), false);
  initDemo(root, 'Fixture', true);
  const before = fs.readFileSync(path.join(root, 'game.html'));
  assert.equal(checkDemo(root).machine_status, 'PASS');
  assert.equal(checkDemo(root).game_executed, false);
  assert.deepEqual(fs.readFileSync(path.join(root, 'game.html')), before);
});
test('existing historical and partially initialized directories cannot be overwritten', t => {
  const root = fixture(t);
  fs.mkdirSync(root);
  fs.writeFileSync(path.join(root, 'old.html'), 'history');
  assert.throws(() => initDemo(root, 'Fixture', true), /new project directory/);
  assert.deepEqual(fs.readdirSync(root), ['old.html']);
});
test('inline script injection in a title remains text', t => {
  const root = fixture(t);
  initDemo(root, '</script><script>throw new Error()</script>', true);
  assert.equal(checkDemo(root).machine_status, 'PASS');
  assert.equal((fs.readFileSync(path.join(root, 'game.html'), 'utf8').match(/<script>/g) || []).length, 1);
});
test('external and sibling resources fail without changing the artifact', t => {
  const root = fixture(t);
  initDemo(root, 'Fixture', true);
  for (const html of ['<img src=other.png>', '<script src="https://example.invalid/a.js"></script>']) {
    fs.writeFileSync(path.join(root, 'game.html'), html);
    assert.throws(() => checkDemo(root), /separate resource/);
    assert.equal(fs.readFileSync(path.join(root, 'game.html'), 'utf8'), html);
  }
});
test('classic and module syntax is parsed without executing game code', t => {
  const root = fixture(t);
  initDemo(root, 'Fixture', true);
  for (const type of ['', ' type="module"']) {
    fs.writeFileSync(path.join(root, 'game.html'), `<script${type}>throw new Error('must not execute');</script>`);
    assert.equal(checkDemo(root).machine_status, 'PASS');
    fs.writeFileSync(path.join(root, 'game.html'), `<script${type}>const = ;</script>`);
    assert.throws(() => checkDemo(root));
  }
});
