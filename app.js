import { EXERCISES } from './exercises.js';

const $ = (id) => document.getElementById(id);
const code = $('code');
const KEY = 'python-practice';
let saved = { done: [], drafts: {}, current: 0 };
try { saved = { ...saved, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* storage is off */ }
let current = Math.min(saved.current, EXERCISES.length - 1);
let worker = null;
let ready = null;
let runId = 0;
let busy = false;

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* storage is off */ } };

const asPython = (v) => (v === true ? 'True' : v === false ? 'False' : JSON.stringify(v));
const describe = (given) => Object.entries(given).map(([k, v]) => `${k} = ${asPython(v)}`).join(', ');
const same = (got, want) => got.trim().toLowerCase() === want.toLowerCase();

function startPython() {
  if (ready) return ready;
  worker = new Worker('runner.js', { type: 'module' });
  ready = new Promise((resolve, reject) => {
    worker.onmessage = ({ data }) => (data.ready ? resolve() : reject(new Error(data.failed)));
    worker.onerror = () => reject(new Error('Python did not load'));
  });
  ready.catch(stopPython);
  return ready;
}

function stopPython() {
  worker?.terminate();
  worker = null;
  ready = null;
}

async function execute(source, cases) {
  await startPython();
  const id = ++runId;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => { stopPython(); reject(new Error('slow')); }, 6000);
    worker.onmessage = ({ data }) => {
      if (data.id !== id) return;
      clearTimeout(timer);
      resolve(data.results);
    };
    worker.postMessage({ id, code: source, cases });
  });
}

function line(text, kind) {
  const p = document.createElement('p');
  p.textContent = text;
  if (kind) p.className = kind;
  return p;
}

async function run(check) {
  if (busy) return;
  busy = true;
  const at = current;
  const ex = EXERCISES[at];
  const out = $('output');
  $('run').disabled = $('check').disabled = true;
  out.replaceChildren(line(ready ? 'Running…' : 'Loading Python. The first time takes a few seconds…', 'note'));
  try {
    const cases = check ? ex.cases : ex.cases.slice(0, 1);
    const results = await execute(code.value, cases.map(([given]) => given));
    if (at !== current) return;
    if (!check) {
      const { output, error } = results[0];
      out.replaceChildren(line(`With ${describe(cases[0][0])}:`, 'note'));
      if (output) out.append(line(output.replace(/\n$/, ''), 'printed'));
      if (error) out.append(line(error.trim(), 'bad'));
      if (!output && !error) out.append(line('Nothing was printed. Use print() to show your answer.', 'note'));
      return;
    }
    let passed = 0;
    const rows = results.map(({ output, error }, i) => {
      const [given, want] = cases[i];
      const ok = !error && same(output, want);
      if (ok) passed += 1;
      const got = error ? error.trim().split('\n').pop() : output.trim() || 'nothing';
      return line(ok ? `✓ ${describe(given)} → ${want}` : `✗ ${describe(given)} → expected ${want}, got ${got}`, ok ? 'good' : 'bad');
    });
    const all = passed === cases.length;
    out.replaceChildren(line(all ? `All ${passed} checks passed. Well done.` : `${passed} of ${cases.length} checks passed.`, all ? 'good head' : 'head'), ...rows);
    if (all && !saved.done.includes(ex.id)) { saved.done.push(ex.id); save(); list(); }
  } catch (e) {
    out.replaceChildren(line(e.message === 'slow'
      ? 'Your code ran for too long and was stopped. Look for a loop that never ends.'
      : 'Python could not load. Check your internet and press the button again.', 'bad'));
  } finally {
    busy = false;
    $('run').disabled = $('check').disabled = false;
  }
}

function list() {
  $('list').replaceChildren(...EXERCISES.map((ex, i) => {
    const button = document.createElement('button');
    const done = saved.done.includes(ex.id);
    button.type = 'button';
    button.textContent = String(i + 1);
    button.title = ex.title;
    button.setAttribute('aria-label', `Exercise ${i + 1}: ${ex.title}${done ? ', solved' : ''}`);
    if (done) button.classList.add('done');
    if (i === current) button.setAttribute('aria-current', 'true');
    button.onclick = () => show(i);
    return button;
  }));
  const solved = EXERCISES.filter((ex) => saved.done.includes(ex.id)).length;
  $('progress').textContent = `${solved} of ${EXERCISES.length} solved`;
}

function starter(ex) {
  const names = Object.keys(ex.cases[0][0]);
  return `# ${names.join(', ')} ${names.length > 1 ? 'are' : 'is'} already set. Write your code below.\n`;
}

function show(i) {
  current = i;
  saved.current = i;
  save();
  const ex = EXERCISES[i];
  $('title').textContent = `${i + 1}. ${ex.title}`;
  $('task').textContent = ex.task;
  $('hint').textContent = ex.hint;
  $('hintbox').open = false;
  code.value = saved.drafts[ex.id] ?? starter(ex);
  $('output').replaceChildren(line('Press Run to try your code, or Check to test every case.', 'note'));
  list();
}

code.addEventListener('input', () => { saved.drafts[EXERCISES[current].id] = code.value; save(); });

// Tab indents and Enter keeps the indent, like a real editor. Esc then Tab leaves the box.
let leave = false;
code.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { leave = true; return; }
  if (e.key === 'Tab' && !e.shiftKey && !leave) {
    e.preventDefault();
    code.setRangeText('    ', code.selectionStart, code.selectionEnd, 'end');
    code.dispatchEvent(new Event('input'));
  } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    run(true);
  } else if (e.key === 'Enter' && !e.isComposing) {
    e.preventDefault();
    const before = code.value.slice(0, code.selectionStart);
    const last = before.slice(before.lastIndexOf('\n') + 1);
    const indent = last.match(/^\s*/)[0] + (last.trimEnd().endsWith(':') ? '    ' : '');
    code.setRangeText('\n' + indent, code.selectionStart, code.selectionEnd, 'end');
    code.dispatchEvent(new Event('input'));
  }
  leave = false;
});

$('run').onclick = () => run(false);
$('check').onclick = () => run(true);
$('reset').onclick = () => {
  delete saved.drafts[EXERCISES[current].id];
  save();
  show(current);
};

show(current);
