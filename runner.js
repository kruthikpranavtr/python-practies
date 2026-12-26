// Runs Python inside a worker, so a program that never ends can be stopped.
const BASE = 'https://cdn.jsdelivr.net/npm/pyodide@314.0.8/';

const ready = import(BASE + 'pyodide.mjs')
  .then(({ loadPyodide }) => loadPyodide({ indexURL: BASE }))
  .then((py) => {
    py.runPython(`
import io, sys, traceback
def _run(code, given):
    out, space = io.StringIO(), {'__name__': '__main__'}
    space.update(given)
    old, sys.stdout = sys.stdout, out
    error = ''
    try:
        exec(compile(code, 'your code', 'exec'), space)
    except BaseException as e:
        lines = traceback.format_exception(e)
        error = ''.join(l for l in lines if 'in _run' not in l and '<exec>' not in l)
    finally:
        sys.stdout = old
    return [out.getvalue()[:5000], error]
`);
    return py;
  });

ready.then(() => postMessage({ ready: true }), (e) => postMessage({ failed: String(e) }));

onmessage = async ({ data }) => {
  const py = await ready;
  const run = py.globals.get('_run');
  const results = data.cases.map((given) => {
    const values = py.toPy(given);
    const answer = run(data.code, values);
    const [output, error] = answer.toJs();
    answer.destroy();
    values.destroy();
    return { output, error };
  });
  run.destroy();
  postMessage({ id: data.id, results });
};
