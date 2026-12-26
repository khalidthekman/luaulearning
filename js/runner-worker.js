import { LuauState } from '../vendor/luauweb.min.js';
import { fmt, cleanError } from './luau-format.js';

// Runs one piece of Luau code in a fresh state so globals never leak between runs.
async function runOne(code, inputs) {
  const out = [];
  const queue = Array.isArray(inputs) ? inputs.slice() : [];
  let state = null;
  try {
    state = await LuauState.createAsync({
      print: (...args) => {
        if (out.length < 2000) out.push(args.map(fmt).join(' '));
      },
      input: () => (queue.length > 0 ? queue.shift() : ''),
    });
    const fn = state.loadstring(code, 'script.luau', true);
    await fn();
    return { output: out.join('\n'), error: null };
  } catch (err) {
    return { output: out.join('\n'), error: cleanError(err) };
  } finally {
    if (state) {
      try { state.destroy(); } catch (_) { /* ignore */ }
    }
  }
}

self.onmessage = async (event) => {
  const msg = event.data || {};
  const id = msg.id;
  try {
    if (msg.type === 'run') {
      const result = await runOne(String(msg.code || ''), msg.inputs);
      self.postMessage({ id, result });
    } else if (msg.type === 'tests') {
      const results = [];
      for (const test of msg.tests || []) {
        const code = String(msg.code || '') + '\n' + String(test.code || '');
        results.push(await runOne(code, test.inputs || []));
      }
      self.postMessage({ id, results });
    } else {
      self.postMessage({ id, error: 'Unknown request type.' });
    }
  } catch (err) {
    self.postMessage({ id, error: cleanError(err) });
  }
};
