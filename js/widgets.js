/* Interactive widgets: runnable code examples, exercises, and quizzes. */
(function () {
  'use strict';

  function showRunResult(outWrap, pre, res) {
    if (res.error) {
      outWrap.classList.add('is-error');
      pre.textContent = (res.output ? res.output + '\n' : '') + res.error;
    } else {
      outWrap.classList.remove('is-error');
      pre.textContent = res.output ? res.output : '(no output)';
    }
  }

  /* ---------- Runnable code example ---------- */

  function mountCodeExample(block, parent) {
    const card = document.createElement('div');
    card.className = 'code-card';

    const bar = document.createElement('div');
    bar.className = 'code-bar';
    const lang = document.createElement('span');
    lang.className = 'code-lang';
    lang.textContent = block.caption || (block.engine === 'roblox' ? 'Roblox Studio only (not runnable here)' : 'Luau');
    bar.appendChild(lang);

    const pre = document.createElement('pre');
    pre.className = 'code';
    const codeEl = document.createElement('code');
    codeEl.innerHTML = highlightLuau(block.code);
    pre.appendChild(codeEl);

    card.appendChild(bar);
    card.appendChild(pre);

    if (block.run) {
      const runBtn = document.createElement('button');
      runBtn.type = 'button';
      runBtn.className = 'btn btn-small';
      runBtn.textContent = 'Run';
      bar.appendChild(runBtn);

      const outWrap = document.createElement('div');
      outWrap.className = 'example-output';
      outWrap.hidden = true;
      outWrap.innerHTML = '<div class="out-label">Output</div><pre></pre>';
      const outPre = outWrap.querySelector('pre');
      card.appendChild(outWrap);

      runBtn.addEventListener('click', async function () {
        runBtn.disabled = true;
        runBtn.textContent = 'Running…';
        outWrap.hidden = false;
        outWrap.classList.remove('is-error');
        outPre.textContent = 'Running…';
        try {
          const res = await window.LuauRunner.run(block.code, block.inputs || []);
          showRunResult(outWrap, outPre, res);
        } catch (err) {
          outWrap.classList.add('is-error');
          outPre.textContent = err.message;
        } finally {
          runBtn.disabled = false;
          runBtn.textContent = 'Run';
        }
      });
    }

    parent.appendChild(card);
  }

  /* ---------- Exercise ---------- */

  function mountExercise(ex, parent, number) {
    const root = document.createElement('div');
    root.className = 'exercise';

    const head = document.createElement('div');
    head.className = 'exercise-head';
    head.innerHTML = '<span class="ex-badge">Exercise ' + number + '</span><h3>' + escapeHtml(ex.title || 'Try it yourself') + '</h3>';

    const prompt = document.createElement('div');
    prompt.className = 'ex-prompt';
    prompt.innerHTML = paragraphsHtml(ex.prompt || '');

    let inputsArea = null;
    const inputsWrap = document.createElement('div');
    inputsWrap.className = 'ex-inputs';
    if (Array.isArray(ex.inputs)) {
      const inputsLabel = document.createElement('label');
      inputsLabel.textContent = 'Simulated inputs (one value per line)';
      inputsArea = document.createElement('textarea');
      inputsArea.rows = 2;
      inputsArea.spellcheck = false;
      inputsArea.autocapitalize = 'off';
      inputsArea.autocomplete = 'off';
      inputsArea.value = ex.inputs.join('\n');
      inputsLabel.appendChild(inputsArea);
      inputsWrap.appendChild(inputsLabel);
    }

    const editor = document.createElement('textarea');
    editor.className = 'editor';
    editor.spellcheck = false;
    editor.autocapitalize = 'off';
    editor.autocomplete = 'off';
    editor.setAttribute('aria-label', 'Code editor for exercise ' + number);
    editor.value = ex.starter || '';

    const actions = document.createElement('div');
    actions.className = 'ex-actions';
    actions.innerHTML = ''
      + '<button type="button" class="btn btn-primary" data-act="run">Run</button>'
      + '<button type="button" class="btn btn-check" data-act="check">Check</button>'
      + '<button type="button" class="btn btn-ghost" data-act="reset">Reset</button>'
      + (ex.hint ? '<button type="button" class="btn btn-ghost" data-act="hint" aria-expanded="false">Hint</button>' : '')
      + (ex.solution ? '<button type="button" class="btn btn-ghost" data-act="solution" aria-expanded="false">Show solution</button>' : '')
      + '<span class="ex-status" data-role="status" aria-live="polite"></span>';

    const extra = document.createElement('div');
    extra.className = 'ex-extra';

    const consoleWrap = document.createElement('div');
    consoleWrap.className = 'console';
    consoleWrap.hidden = true;
    consoleWrap.innerHTML = '<div class="console-label">Output</div><pre></pre>';
    const consolePre = consoleWrap.querySelector('pre');

    const results = document.createElement('div');
    results.className = 'test-results';
    results.hidden = true;

    root.append(head, prompt, inputsWrap, editor, actions, extra, consoleWrap, results);
    parent.appendChild(root);

    const status = actions.querySelector('[data-role="status"]');
    const runBtn = actions.querySelector('[data-act="run"]');
    const checkBtn = actions.querySelector('[data-act="check"]');
    const resetBtn = actions.querySelector('[data-act="reset"]');
    const hintBtn = actions.querySelector('[data-act="hint"]');
    const solutionBtn = actions.querySelector('[data-act="solution"]');

    function currentInputs() {
      if (!inputsArea) return [];
      return inputsArea.value
        .split('\n')
        .map(function (s) { return s.trim(); })
        .filter(function (s) { return s.length > 0; });
    }

    let hintBox = null;
    let solutionBox = null;
    let busy = false;

    function setBusy(value, text) {
      busy = value;
      runBtn.disabled = value;
      checkBtn.disabled = value;
      status.textContent = text || '';
    }

    editor.addEventListener('keydown', function (e) {
      if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        editor.value = editor.value.slice(0, start) + '  ' + editor.value.slice(end);
        editor.selectionStart = editor.selectionEnd = start + 2;
      } else if (e.key === 'Enter') {
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        if (start !== end) return;
        const before = editor.value.slice(0, start);
        const lineStart = before.lastIndexOf('\n') + 1;
        const line = before.slice(lineStart);
        const indentMatch = line.match(/^[ \t]*/);
        const indent = indentMatch ? indentMatch[0] : '';
        const extraIndent = /(?:\bthen|\bdo|\bfunction|\belse|\brepeat|\{)\s*$/.test(line) ? '  ' : '';
        if (!indent && !extraIndent) return;
        e.preventDefault();
        const insert = '\n' + indent + extraIndent;
        editor.value = editor.value.slice(0, start) + insert + editor.value.slice(end);
        editor.selectionStart = editor.selectionEnd = start + insert.length;
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (!busy) doCheck();
      }
    });

    function clearResults() {
      results.hidden = true;
      results.innerHTML = '';
    }

    async function doRun() {
      if (busy) return;
      setBusy(true, 'Running…');
      consoleWrap.hidden = false;
      consoleWrap.classList.remove('is-error');
      consolePre.textContent = 'Running…';
      let finalStatus = '';
      try {
        const res = await window.LuauRunner.run(editor.value, currentInputs());
        showRunResult(consoleWrap, consolePre, res);
        finalStatus = res.error ? 'Finished with an error.' : 'Finished.';
      } catch (err) {
        consoleWrap.classList.add('is-error');
        consolePre.textContent = err.message;
      } finally {
        setBusy(false, finalStatus);
      }
    }

    function renderResults(testResults) {
      results.hidden = false;
      const visible = testResults.filter(function (r) { return !r.hidden; });
      const passedAll = testResults.length > 0 && testResults.every(function (r) { return r.pass; });
      const passedVisible = visible.filter(function (r) { return r.pass; }).length;
      let html = '';
      if (passedAll) {
        html += '<div class="test-summary ok">All tests passed.</div>';
      } else {
        html += '<div class="test-summary bad">Not yet — ' + passedVisible + ' of ' + visible.length + ' tests passed. Fix the failures and check again.</div>';
      }
      testResults.forEach(function (r, i) {
        const label = r.hidden ? ('Hidden test ' + (i + 1)) : r.name;
        html += '<div class="test-item"><span class="test-icon ' + (r.pass ? 'ok' : 'bad') + '" aria-hidden="true">' + (r.pass ? '✓' : '✗') + '</span><span>' + escapeHtml(label) + '</span></div>';
        if (!r.pass && !r.hidden) {
          html += '<div class="test-detail">';
          if (r.error) {
            html += '<span class="lbl">Error</span><pre>' + escapeHtml(r.error) + '</pre>';
          } else {
            html += '<span class="lbl">Expected</span><pre>' + escapeHtml(String(r.expected == null ? '' : r.expected)) + '</pre>';
            html += '<span class="lbl">Got</span><pre>' + escapeHtml(r.actual ? r.actual : '(no output)') + '</pre>';
          }
          html += '</div>';
        }
      });
      results.innerHTML = html;
    }

    async function doCheck() {
      if (busy) return;
      setBusy(true, 'Checking…');
      let finalStatus = '';
      try {
        const testResults = await window.LuauRunner.check(editor.value, ex.tests || [], currentInputs());
        renderResults(testResults);
        const allPassed = testResults.length > 0 && testResults.every(function (r) { return r.pass; });
        finalStatus = allPassed ? 'All tests passed.' : 'Some tests failed.';
      } catch (err) {
        results.hidden = false;
        results.innerHTML = '<div class="test-summary bad">' + escapeHtml(err.message) + '</div>';
      } finally {
        setBusy(false, finalStatus);
      }
    }

    runBtn.addEventListener('click', doRun);
    checkBtn.addEventListener('click', doCheck);

    resetBtn.addEventListener('click', function () {
      editor.value = ex.starter || '';
      clearResults();
      consoleWrap.hidden = true;
      status.textContent = '';
      editor.focus();
    });

    if (hintBtn) {
      hintBtn.addEventListener('click', function () {
        if (!hintBox) {
          hintBox = document.createElement('div');
          hintBox.className = 'hint-box';
          hintBox.innerHTML = paragraphsHtml(ex.hint);
          extra.appendChild(hintBox);
        } else {
          hintBox.hidden = !hintBox.hidden;
        }
        hintBtn.setAttribute('aria-expanded', String(!hintBox.hidden));
        hintBtn.textContent = hintBox.hidden ? 'Hint' : 'Hide hint';
      });
    }

    if (solutionBtn) {
      solutionBtn.addEventListener('click', function () {
        if (!solutionBox) {
          solutionBox = document.createElement('div');
          solutionBox.className = 'solution-box';
          solutionBox.innerHTML = '<div class="code-card"><div class="code-bar"><span class="code-lang">Solution</span></div><pre class="code"><code>' + highlightLuau(ex.solution) + '</code></pre></div>';
          extra.appendChild(solutionBox);
        } else {
          solutionBox.hidden = !solutionBox.hidden;
        }
        solutionBtn.setAttribute('aria-expanded', String(!solutionBox.hidden));
        solutionBtn.textContent = solutionBox.hidden ? 'Show solution' : 'Hide solution';
      });
    }
  }

  /* ---------- Quiz ---------- */

  function mountQuiz(questions, parent, title) {
    const wrap = document.createElement('div');
    wrap.className = 'quiz';
    const heading = document.createElement('h3');
    heading.className = 'quiz-title';
    heading.textContent = title || 'Knowledge check';
    const sub = document.createElement('p');
    sub.className = 'quiz-sub';
    sub.textContent = 'Choose an answer, then check it. The explanation appears after you check.';
    wrap.append(heading, sub);

    questions.forEach(function (q, qi) {
      const multi = !!q.multi;
      const answer = Array.isArray(q.answer) ? q.answer.slice() : [q.answer];
      const qEl = document.createElement('div');
      qEl.className = 'quiz-q';
      const groupName = 'quiz-' + qi + '-' + Math.random().toString(36).slice(2, 8);

      let html = '<p class="q-text">' + (qi + 1) + '. ' + inlineMd(q.q) + (multi ? ' <span class="pill">Select all that apply</span>' : '') + '</p><div class="q-opts">';
      q.options.forEach(function (opt, oi) {
        html += '<label class="q-opt" data-opt="' + oi + '"><input type="' + (multi ? 'checkbox' : 'radio') + '" name="' + groupName + '" value="' + oi + '"><span>' + inlineMd(opt) + '</span></label>';
      });
      html += '</div><div class="q-actions"><button type="button" class="btn btn-small" data-act="check">Check answer</button><button type="button" class="btn btn-small btn-ghost" data-act="retry" hidden>Try again</button></div><div class="q-feedback" hidden></div>';
      qEl.innerHTML = html;
      wrap.appendChild(qEl);

      const labels = Array.from(qEl.querySelectorAll('.q-opt'));
      const inputs = Array.from(qEl.querySelectorAll('input'));
      const checkBtn = qEl.querySelector('[data-act="check"]');
      const retryBtn = qEl.querySelector('[data-act="retry"]');
      const feedback = qEl.querySelector('.q-feedback');

      function lock(value) {
        inputs.forEach(function (inp) { inp.disabled = value; });
        labels.forEach(function (label) { label.classList.toggle('is-locked', value); });
      }

      checkBtn.addEventListener('click', function () {
        const picked = inputs
          .filter(function (inp) { return inp.checked; })
          .map(function (inp) { return Number(inp.value); });
        if (picked.length === 0) {
          feedback.hidden = false;
          feedback.className = 'q-feedback bad';
          feedback.textContent = 'Pick an answer first.';
          return;
        }
        const correct = picked.length === answer.length && picked.every(function (v) { return answer.indexOf(v) !== -1; });
        lock(true);
        labels.forEach(function (label) {
          const oi = Number(label.getAttribute('data-opt'));
          if (answer.indexOf(oi) !== -1) label.classList.add('is-correct');
          if (picked.indexOf(oi) !== -1 && answer.indexOf(oi) === -1) label.classList.add('is-wrong');
        });
        feedback.hidden = false;
        feedback.className = 'q-feedback ' + (correct ? 'ok' : 'bad');
        feedback.innerHTML = (correct ? '<strong>Correct.</strong> ' : '<strong>Not quite.</strong> ') + inlineMd(q.explain || '');
        checkBtn.hidden = true;
        retryBtn.hidden = false;
      });

      retryBtn.addEventListener('click', function () {
        inputs.forEach(function (inp) { inp.checked = false; });
        lock(false);
        labels.forEach(function (label) { label.classList.remove('is-correct', 'is-wrong'); });
        feedback.hidden = true;
        checkBtn.hidden = false;
        retryBtn.hidden = true;
      });
    });

    parent.appendChild(wrap);
  }

  window.Widgets = {
    mountCodeExample: mountCodeExample,
    mountExercise: mountExercise,
    mountQuiz: mountQuiz,
  };
})();
