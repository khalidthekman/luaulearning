/* LuauRunner: main-thread wrapper around the Luau WebAssembly worker. */
(function () {
  'use strict';

  const WORKER_URL = 'js/runner-worker.js';
  const RUN_TIMEOUT_MS = 5000;
  const TESTS_TIMEOUT_MS = 15000;

  let worker = null;
  let nextId = 1;
  const pending = new Map();

  function failAll(message) {
    for (const entry of pending.values()) {
      clearTimeout(entry.timer);
      entry.reject(new Error(message));
    }
    pending.clear();
  }

  function killWorker(message) {
    if (worker) {
      try { worker.terminate(); } catch (_) { /* ignore */ }
      worker = null;
    }
    failAll(message || 'The Luau engine stopped.');
  }

  function ensureWorker() {
    if (worker) return worker;
    const w = new Worker(WORKER_URL, { type: 'module' });
    w.onmessage = (event) => {
      const msg = event.data || {};
      const entry = pending.get(msg.id);
      if (!entry) return;
      pending.delete(msg.id);
      clearTimeout(entry.timer);
      if (msg.error) entry.reject(new Error(msg.error));
      else entry.resolve(msg);
    };
    w.onerror = () => {
      killWorker('The Luau engine could not start. Reload the page. If it still fails, open the site from its GitHub Pages link.');
    };
    w.onmessageerror = () => {
      killWorker('The Luau engine sent an unreadable message.');
    };
    worker = w;
    return worker;
  }

  function request(payload, timeoutMs, timeoutMessage) {
    return new Promise((resolve, reject) => {
      let w;
      try {
        w = ensureWorker();
      } catch (err) {
        reject(new Error('Could not start the Luau engine: ' + err.message));
        return;
      }
      const id = nextId++;
      const timer = setTimeout(() => killWorker(timeoutMessage), timeoutMs);
      pending.set(id, { resolve, reject, timer });
      w.postMessage(Object.assign({ id: id }, payload));
    });
  }

  function normalize(text) {
    return String(text == null ? '' : text)
      .replace(/\r\n?/g, '\n')
      .split('\n')
      .map(function (line) { return line.replace(/[ \t]+$/g, ''); })
      .join('\n')
      .replace(/^\n+/, '')
      .replace(/\n+$/, '');
  }

  // Runs code once. Resolves to { output, error }.
  function run(code, inputs) {
    return request(
      { type: 'run', code: String(code || ''), inputs: inputs || [] },
      RUN_TIMEOUT_MS,
      'Time limit reached (5 seconds). Your code may have an infinite loop.'
    ).then(function (msg) { return msg.result; });
  }

  // Runs the user's code followed by each test's code.
  // Each test: { name, code, expect, hidden, inputs }. Resolves to an array of results.
  function check(code, tests, inputs) {
    const list = tests || [];
    const payload = list.map(function (t) {
      return { code: t.code || '', inputs: Array.isArray(t.inputs) ? t.inputs : (inputs || []) };
    });
    return request(
      { type: 'tests', code: String(code || ''), tests: payload, inputs: inputs || [] },
      TESTS_TIMEOUT_MS,
      'Time limit reached (15 seconds). Your code may have an infinite loop.'
    ).then(function (msg) {
      const results = msg.results || [];
      return list.map(function (test, i) {
        const r = results[i] || { output: '', error: 'No result.' };
        const alternatives = Array.isArray(test.expect) ? test.expect : [test.expect];
        const actual = normalize(r.output);
        const pass = !r.error && alternatives.some(function (exp) { return normalize(exp) === actual; });
        return {
          name: test.name || ('Test ' + (i + 1)),
          hidden: !!test.hidden,
          pass: pass,
          error: r.error || null,
          expected: alternatives[0],
          actual: r.output,
        };
      });
    });
  }

  function warmUp() {
    try { ensureWorker(); } catch (_) { /* reported on first run */ }
  }

  window.LuauRunner = { run: run, check: check, normalize: normalize, warmUp: warmUp };
})();
