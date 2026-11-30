import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {initProject} from '../scripts/prototype-project.mjs';

// New workflow navigation must not leak source-template paths into user projects.
for (const lifecycle of ['single-file', 'maintained-project']) {
  test('generated documents are locally consumable without F2S source: ' + lifecycle, t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'f2s-portable-docs-'));
    t.after(() => {
      assert.equal(path.dirname(path.resolve(root)), path.resolve(os.tmpdir()));
      assert.ok(path.basename(root).startsWith('f2s-portable-docs-'));
      fs.rmSync(root, {recursive: true, force: true});
    });
    initProject(root, 'Independent receiver', lifecycle, true);
    let links = 0;
    for (const file of fs.readdirSync(root).filter(name => name.endsWith('.md'))) {
      const content = fs.readFileSync(path.join(root, file), 'utf8');
      for (const match of content.matchAll(/\[[^\]\n]*\]\(([^)\n]+)\)/g)) {
        const target = match[1].trim().split('#')[0];
        if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue;
        const actual = path.resolve(root, path.dirname(file), decodeURIComponent(target));
        const relative = path.relative(root, actual);
        assert.ok(!relative.startsWith('..') && !path.isAbsolute(relative), file + ': source path leaked');
        assert.ok(fs.existsSync(actual), file + ': generated link missing: ' + target);
        links++;
      }
    }
    assert.ok(links > 0, 'receiver entry must route to its actual generated documents');
  });
}
