import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const source = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const requireValue = (condition, message) => { if (!condition) throw new Error(message); };

export function initDemo(project, name, apply = false) {
  const root = path.resolve(project);
  const relative = path.relative(source, root);
  const outsideModule = relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative);
  requireValue(outsideModule, 'Choose a project directory outside the module');
  requireValue(typeof name === 'string' && name.trim(), 'Project name required');
  let parent = root;
  while (!fs.existsSync(parent)) parent = path.dirname(parent);
  requireValue(fs.realpathSync(parent).toLowerCase() === parent.toLowerCase(), 'Linked project parent refused');
  requireValue(fs.statSync(parent).isDirectory(), 'Project parent must be a directory');
  requireValue(!fs.existsSync(root), 'Use a new project directory; existing and historical projects are preserved');
  const files = ['game.html', 'README.md', 'archive/README.md'];
  if (!apply) return {mode: 'plan', project: root, files, gameplay_created: false};
  // mkdir without recursive at the project boundary serializes competing creators.
  requireValue(!fs.existsSync(root), 'Apply requires a new directory; choose a fresh project path');
  fs.mkdirSync(path.dirname(root), {recursive: true});
  fs.mkdirSync(root);
  for (const file of files) {
    let text = fs.readFileSync(path.join(source, 'templates/tiny-demo', file), 'utf8').replace(/\r\n/g, '\n');
    text = text.replaceAll('{{project_name}}', name.replaceAll('\n', ' '));
    if (file === 'game.html') text = text.replace('__TITLE_JSON__', JSON.stringify(name).replaceAll('<', '\\u003c'));
    fs.mkdirSync(path.dirname(path.join(root, file)), {recursive: true});
    fs.writeFileSync(path.join(root, file), text, {flag: 'wx'});
  }
  return {mode: 'apply', project: root, files, gameplay_created: false};
}

export function checkDemo(project) {
  const root = path.resolve(project);
  const html = fs.readFileSync(path.join(root, 'game.html'), 'utf8');
  for (const file of ['README.md', 'archive/README.md']) requireValue(fs.statSync(path.join(root, file)).isFile(), 'Missing ' + file);
  const body = html.replace(/<!--[\s\S]*?-->/g, '');
  for (const tag of body.matchAll(/<(?:script|link|img|audio|video|source|iframe)\b[^>]*>/gi)) {
    for (const ref of tag[0].matchAll(/\b(?:src|href)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) {
      const value = ref[1] ?? ref[2] ?? ref[3];
      requireValue(!value || /^(?:data:|#)/i.test(value), 'Single HTML has a separate resource: ' + value);
    }
  }
  for (const script of body.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (/\btype\s*=\s*["']?module/i.test(script[1])) {
      const parsed = spawnSync(process.execPath, ['--check', '--input-type=module'], {input: script[2], encoding: 'utf8', timeout: 5000, windowsHide: true});
      requireValue(parsed.status === 0, parsed.stderr || 'Module syntax failed');
    } else {
      if (/\btype\s*=/.test(script[1]) && !/\btype\s*=\s*["']?(?:text|application)\/javascript/i.test(script[1])) continue;
      new vm.Script(script[2]);
    }
  }
  return {machine_status: 'PASS', writes: false, game_executed: false,
    sha256: crypto.createHash('sha256').update(html).digest('hex'),
    manual_review: ['CSS URLs, dynamic requests and inline asset integrity', 'Real input, full loop, restart, viewport and audio', 'Actual quality stage and user recognition']};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [command, ...args] = process.argv.slice(2);
    const options = {};
    for (let i = 0; i < args.length; i++) {
      const key = args[i];
      requireValue(['--project', '--name', '--apply'].includes(key) && !(key in options), 'Unknown or duplicate option');
      if (key === '--apply') options[key] = true;
      else { requireValue(args[i + 1] && !args[i + 1].startsWith('--'), 'Missing option value'); options[key] = args[++i]; }
    }
    requireValue(options['--project'], '--project required');
    requireValue(command === 'init' || command === 'check' && !options['--apply'], 'Use init or read-only check');
    const result = command === 'init' ? initDemo(options['--project'], options['--name'], options['--apply']) : checkDemo(options['--project']);
    console.log(JSON.stringify(result, null, 2));
  } catch (error) { console.error(error.message); process.exitCode = 2; }
}
