/* Basic local lesson progress. Stored in this browser with localStorage. */
(function () {
  'use strict';

  const KEY = 'luaulearning.progress.v1';
  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      const data = raw ? JSON.parse(raw) : null;
      if (data && typeof data === 'object' && data.done && typeof data.done === 'object') {
        return { done: data.done };
      }
    } catch (_) { /* ignore broken or blocked storage */ }
    return { done: {} };
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (_) { /* storage may be blocked; progress just will not persist */ }
  }

  function isDone(id) {
    return state.done[id] === true;
  }

  function setDone(id, value) {
    if (value) state.done[id] = true;
    else delete state.done[id];
    save();
  }

  function toggle(id) {
    const next = !isDone(id);
    setDone(id, next);
    return next;
  }

  function count(ids) {
    let n = 0;
    for (let i = 0; i < ids.length; i++) {
      if (isDone(ids[i])) n++;
    }
    return n;
  }

  window.Progress = { isDone: isDone, setDone: setDone, toggle: toggle, count: count };
})();
