/* LuauLearning single-page app: router, home page, lesson pages, sidebar. */
(function () {
  'use strict';

  const app = document.getElementById('app');
  const course = window.LuauCourse || { parts: [] };
  const ordered = [];
  const byId = new Map();
  let scrollTarget = null;

  /* Course order: modules in data order, each project right after the module it tests. */
  function partsInOrder() {
    const modules = course.parts.filter(function (p) { return p.kind !== 'project'; });
    const projects = course.parts.filter(function (p) { return p.kind === 'project'; });
    const result = [];
    modules.forEach(function (mod) {
      result.push(mod);
      projects.forEach(function (proj) {
        if (proj.after === mod.id) result.push(proj);
      });
    });
    projects.forEach(function (proj) {
      const placed = modules.some(function (mod) { return mod.id === proj.after; });
      if (!placed) result.push(proj);
    });
    return result;
  }

  const orderedParts = partsInOrder();

  orderedParts.forEach(function (part) {
    part.lessons.forEach(function (lesson, lessonIdx) {
      const entry = { lesson: lesson, part: part, lessonIdx: lessonIdx };
      ordered.push(entry);
      byId.set(lesson.id, entry);
    });
  });

  function partKicker(part) {
    return (part.kind === 'project' ? 'Project ' : 'Module ') + part.number;
  }

  function moduleParts() {
    return orderedParts.filter(function (p) { return p.kind !== 'project'; });
  }

  function projectParts() {
    return orderedParts.filter(function (p) { return p.kind === 'project'; });
  }

  function projectAfterLabel(part) {
    if (!part.after) return '';
    const mod = course.parts.find(function (p) { return p.id === part.after; });
    return mod ? ('after Module ' + mod.number) : '';
  }

  function typeLabel(type) {
    if (type === 'luau') return 'Luau · runs in this browser';
    if (type === 'roblox') return 'Roblox · reading + quiz';
    return 'Project · ' + (type === 'project' ? 'browser or Studio' : type);
  }

  function lessonIds(part) {
    return part.lessons.map(function (l) { return l.id; });
  }

  function allLessonIds() {
    return ordered.map(function (e) { return e.lesson.id; });
  }

  function findNextEntry() {
    for (let i = 0; i < ordered.length; i++) {
      if (!Progress.isDone(ordered[i].lesson.id)) return ordered[i];
    }
    return null;
  }

  /* ---------- Home ---------- */

  function partCardHtml(part) {
    const isProject = part.kind === 'project';
    const ids = lessonIds(part);
    const done = Progress.count(ids);
    const total = part.lessons.length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    let html = '<section class="part-card' + (isProject ? ' is-project' : '') + '" id="part-' + part.id + '">';
    html += '<div class="part-head"><div><div class="part-kicker">' + partKicker(part) + '</div><h3>' + escapeHtml(part.title) + '</h3></div>';
    if (isProject) {
      html += '<div class="part-progress">' + (done ? '<strong>Complete</strong>' : 'Not complete yet') + '</div>';
    } else {
      html += '<div class="part-progress"><strong>' + done + ' / ' + total + '</strong> lessons done'
        + '<div class="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '" aria-label="' + escapeHtml(part.title) + ' progress"><span style="width:' + pct + '%"></span></div></div>';
    }
    html += '</div>';
    html += '<p class="part-summary">' + inlineMd(part.summary || '') + '</p>';
    html += '<ol class="part-lessons">';
    part.lessons.forEach(function (lesson, i) {
      const doneLesson = Progress.isDone(lesson.id);
      const num = isProject ? ('P' + part.number) : (part.number + '.' + (i + 1));
      html += '<li><a href="#/lesson/' + lesson.id + '" class="' + (doneLesson ? 'is-done' : '') + '">'
        + '<span class="chk' + (doneLesson ? ' is-done' : '') + '" aria-hidden="true">✓</span>'
        + '<span class="num">' + num + '</span>'
        + '<span class="ttl">' + escapeHtml(lesson.title) + '</span></a></li>';
    });
    html += '</ol></section>';
    return html;
  }

  function renderHome() {
    document.title = 'LuauLearning — Learn Luau for Roblox';
    const ids = allLessonIds();
    const done = Progress.count(ids);
    const total = ordered.length;
    const next = findNextEntry();
    const first = ordered[0];
    const primaryEntry = next || first;
    const primaryLabel = !next ? 'Review from the start' : (done === 0 ? 'Start the course' : 'Continue');
    const moduleCount = course.parts.filter(function (p) { return p.kind !== 'project'; }).length;
    const projectCount = course.parts.filter(function (p) { return p.kind === 'project'; }).length;

    let html = '<div class="page">';
    html += '<section class="hero">';
    html += '<div class="eyebrow">Luau · Roblox Studio</div>';
    html += '<h1>Learn Luau. Build Roblox games.</h1>';
    html += '<p class="lead">A complete interactive course in Luau, the programming language of Roblox. Start at Hello World, master the language, learn how Roblox scripts work, and finish with small projects that test your skills.</p>';
    html += '<div class="hero-actions"><a class="btn btn-primary btn-lg" href="#/lesson/' + primaryEntry.lesson.id + '">' + escapeHtml(primaryLabel) + ': ' + escapeHtml(primaryEntry.lesson.title) + '</a></div>';
    html += '<p class="hero-meta">' + moduleCount + ' modules · ' + total + ' lessons · ' + projectCount + ' projects · ' + done + ' of ' + total + ' lessons complete in this browser</p>';
    html += '</section>';

    html += '<section class="how">';
    html += '<div class="how-card"><h3>Run real Luau</h3><p>Luau lessons include code examples you can run and exercises checked by a real Luau engine inside this page.</p></div>';
    html += '<div class="how-card"><h3>Roblox: read and quiz</h3><p>Roblox-only topics such as RemoteEvents, DataStores, and UI use reading and quizzes, with code you can copy into Roblox Studio.</p></div>';
    html += '<div class="how-card"><h3>Projects, not dream games</h3><p>Four small projects test what you learned. Each one is short enough to finish and focused on programming.</p></div>';
    html += '</section>';

    html += '<section class="curriculum" id="curriculum"><h2>Curriculum</h2><p class="section-sub">Work through the modules in order. Each module ends with a review. Every project appears in the course outline right after the module it tests.</p>';
    moduleParts().forEach(function (part) { html += partCardHtml(part); });
    html += '</section>';

    const projects = projectParts();
    if (projects.length > 0) {
      html += '<section class="projects-block" id="projects" aria-labelledby="projects-title">';
      html += '<h2 id="projects-title">Projects</h2>';
      html += '<p class="section-sub">Small games that test your programming skills. Each one comes right after the module it tests.</p>';
      html += '<ol class="hp-list">';
      projects.forEach(function (part) {
        const lesson = part.lessons[0];
        const doneProject = Progress.isDone(lesson.id);
        const after = projectAfterLabel(part);
        html += '<li><a href="#/lesson/' + lesson.id + '" class="' + (doneProject ? 'is-done' : '') + '">'
          + '<span class="chk' + (doneProject ? ' is-done' : '') + '" aria-hidden="true">✓</span>'
          + '<span class="hp-num">' + part.number + '</span>'
          + '<span class="hp-title">' + escapeHtml(part.title) + '</span>'
          + (after ? '<span class="hp-after">' + after + '</span>' : '')
          + '</a></li>';
      });
      html += '</ol></section>';
    }
    html += '</div>';

    app.innerHTML = html;
    if (scrollTarget === 'curriculum') {
      scrollTarget = null;
      const el = document.getElementById('curriculum');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }

  /* ---------- Lesson sidebar ---------- */

  function sidebarHtml(currentId) {
    let html = '<div class="sidebar-head"><strong>Course outline</strong><span>' + Progress.count(allLessonIds()) + ' / ' + ordered.length + ' done</span></div>';
    orderedParts.forEach(function (part) {
      const isProject = part.kind === 'project';
      if (isProject) {
        const lesson = part.lessons[0];
        const doneProject = Progress.isDone(lesson.id);
        const current = lesson.id === currentId;
        html += '<div class="side-part is-project">';
        html += '<div class="side-part-head"><span class="side-kicker">Project ' + part.number + '</span><span class="side-count">' + projectAfterLabel(part) + '</span></div>';
        html += '<ul class="side-list"><li><a href="#/lesson/' + lesson.id + '" class="' + (current ? 'is-current' : '') + '"' + (current ? ' aria-current="page"' : '') + '>'
          + '<span class="chk' + (doneProject ? ' is-done' : '') + '" aria-hidden="true">✓</span>'
          + '<span>' + escapeHtml(part.title) + '</span></a></li></ul></div>';
        return;
      }
      const done = Progress.count(lessonIds(part));
      html += '<div class="side-part">';
      html += '<div class="side-part-head"><span class="side-kicker">' + partKicker(part) + '</span>';
      html += isProject
        ? '<span class="side-count">' + (done ? 'done' : '') + '</span>'
        : '<span class="side-count">' + done + '/' + part.lessons.length + '</span>';
      html += '</div>';
      html += '<div class="side-title">' + escapeHtml(part.title) + '</div>';
      html += '<ul class="side-list">';
      part.lessons.forEach(function (lesson) {
        const doneLesson = Progress.isDone(lesson.id);
        html += '<li><a href="#/lesson/' + lesson.id + '" class="' + (lesson.id === currentId ? 'is-current' : '') + '"' + (lesson.id === currentId ? ' aria-current="page"' : '') + '>'
          + '<span class="chk' + (doneLesson ? ' is-done' : '') + '" aria-hidden="true">✓</span>'
          + '<span>' + escapeHtml(lesson.title) + '</span></a></li>';
      });
      html += '</ul></div>';
    });
    return html;
  }

  /* ---------- Lesson blocks ---------- */

  function renderBlock(block, parent, ctx) {
    if (block.h !== undefined) {
      const h = document.createElement('h3');
      h.className = 'block-h';
      h.innerHTML = inlineMd(block.h);
      parent.appendChild(h);
      return;
    }
    if (block.p !== undefined) {
      const holder = document.createElement('div');
      holder.innerHTML = paragraphsHtml(block.p);
      while (holder.firstChild) parent.appendChild(holder.firstChild);
      return;
    }
    if (block.ul !== undefined) {
      const ul = document.createElement('ul');
      ul.innerHTML = block.ul.map(function (item) { return '<li>' + inlineMd(item) + '</li>'; }).join('');
      parent.appendChild(ul);
      return;
    }
    if (block.ol !== undefined) {
      const ol = document.createElement('ol');
      ol.innerHTML = block.ol.map(function (item) { return '<li>' + inlineMd(item) + '</li>'; }).join('');
      parent.appendChild(ol);
      return;
    }
    if (block.code !== undefined) {
      Widgets.mountCodeExample(block, parent);
      return;
    }
    const callouts = [['note', 'Note'], ['tip', 'Tip'], ['warn', 'Watch out'], ['roblox', 'In Roblox']];
    for (let i = 0; i < callouts.length; i++) {
      const key = callouts[i][0];
      if (block[key] !== undefined) {
        const c = document.createElement('div');
        c.className = 'callout callout-' + key;
        c.innerHTML = '<span class="callout-label">' + callouts[i][1] + '</span>' + paragraphsHtml(block[key]);
        parent.appendChild(c);
        return;
      }
    }
    if (block.table) {
      const wrap = document.createElement('div');
      wrap.className = 'table-wrap';
      let html = '<table class="data">';
      if (block.table.head) {
        html += '<thead><tr>' + block.table.head.map(function (cell) { return '<th>' + inlineMd(cell) + '</th>'; }).join('') + '</tr></thead>';
      }
      html += '<tbody>' + block.table.rows.map(function (row) {
        return '<tr>' + row.map(function (cell) { return '<td>' + inlineMd(cell) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table>';
      wrap.innerHTML = html;
      parent.appendChild(wrap);
      return;
    }
    if (block.exercise) {
      Widgets.mountExercise(block.exercise, parent, ctx.nextExercise());
      return;
    }
    if (block.quiz) {
      Widgets.mountQuiz(block.quiz, parent, block.quizTitle);
      return;
    }
    console.warn('Unknown lesson block:', block);
  }

  /* ---------- Lesson page ---------- */

  function renderLesson(id) {
    const entry = byId.get(id);
    if (!entry) {
      renderMissing();
      return;
    }
    const lesson = entry.lesson;
    const part = entry.part;
    document.title = lesson.title + ' — LuauLearning';

    const idx = ordered.indexOf(entry);
    const prev = idx > 0 ? ordered[idx - 1] : null;
    const next = idx < ordered.length - 1 ? ordered[idx + 1] : null;

    app.innerHTML = ''
      + '<div class="layout" id="layout">'
      + '<div class="sidebar-backdrop" data-act="close-sidebar"></div>'
      + '<aside class="sidebar" id="sidebar" aria-label="Course outline">' + sidebarHtml(id) + '</aside>'
      + '<main class="lesson-main"><article class="lesson" id="lesson-article"></article></main>'
      + '</div>';

    const article = document.getElementById('lesson-article');

    const header = document.createElement('header');
    header.className = 'lesson-head';
    header.innerHTML = ''
      + '<div class="lesson-topbar"><button type="button" class="btn btn-small sidebar-toggle" data-act="toggle-sidebar" aria-label="Open course outline">☰ Lessons</button></div>'
      + '<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Curriculum</a><span aria-hidden="true">/</span><span>' + (part.kind === 'project' ? partKicker(part) : (partKicker(part) + ': ' + escapeHtml(part.title))) + '</span></nav>'
      + '<h1 class="lesson-title">' + escapeHtml(lesson.title) + '</h1>'
      + '<div class="lesson-meta"><span class="pill pill-' + lesson.type + '">' + escapeHtml(typeLabel(lesson.type)) + '</span>'
      + '<span>' + (part.kind === 'project' ? (partKicker(part) + (projectAfterLabel(part) ? ' · ' + projectAfterLabel(part) : '')) : ('Lesson ' + (entry.lessonIdx + 1) + ' of ' + part.lessons.length)) + '</span></div>';
    article.appendChild(header);

    const content = document.createElement('div');
    content.className = 'lesson-content';
    article.appendChild(content);

    let exCount = 0;
    (lesson.blocks || []).forEach(function (block) {
      renderBlock(block, content, {
        nextExercise: function () { exCount += 1; return exCount; },
      });
    });

    const completeBox = document.createElement('div');
    completeBox.className = 'complete-box';
    const completeBtn = document.createElement('button');
    completeBtn.type = 'button';
    completeBtn.id = 'complete-btn';
    completeBtn.className = 'btn btn-complete';
    const note = document.createElement('span');
    note.className = 'complete-note';
    note.textContent = 'Progress is saved in this browser only.';

    function syncCompleteBtn() {
      const doneNow = Progress.isDone(lesson.id);
      completeBtn.classList.toggle('is-done', doneNow);
      completeBtn.textContent = doneNow ? '✓ Lesson complete — click to undo' : 'Mark lesson complete';
    }

    completeBtn.addEventListener('click', function () {
      Progress.toggle(lesson.id);
      syncCompleteBtn();
      const sidebar = document.getElementById('sidebar');
      if (sidebar) sidebar.innerHTML = sidebarHtml(id);
    });
    syncCompleteBtn();
    completeBox.appendChild(completeBtn);
    completeBox.appendChild(note);
    article.appendChild(completeBox);

    const nav = document.createElement('nav');
    nav.className = 'lesson-nav';
    nav.setAttribute('aria-label', 'Lesson navigation');
    nav.innerHTML = ''
      + (prev ? '<a class="prev" href="#/lesson/' + prev.lesson.id + '"><span class="dir">← Previous</span><span class="ttl">' + escapeHtml(prev.lesson.title) + '</span></a>' : '')
      + (next ? '<a class="next" href="#/lesson/' + next.lesson.id + '"><span class="dir">Next →</span><span class="ttl">' + escapeHtml(next.lesson.title) + '</span></a>' : '');
    article.appendChild(nav);

    const layout = document.getElementById('layout');
    const toggleBtn = article.querySelector('[data-act="toggle-sidebar"]');
    if (toggleBtn) toggleBtn.addEventListener('click', function () { layout.classList.toggle('sidebar-open'); });
    const backdrop = layout.querySelector('[data-act="close-sidebar"]');
    if (backdrop) backdrop.addEventListener('click', function () { layout.classList.remove('sidebar-open'); });

    window.scrollTo(0, 0);
  }

  function renderMissing() {
    document.title = 'Not found — LuauLearning';
    app.innerHTML = '<div class="page"><section class="hero"><div class="eyebrow">Not found</div><h1>That lesson does not exist.</h1><p class="lead">Use the curriculum page to pick a lesson.</p><p><a class="btn btn-primary" href="#/">Back to the curriculum</a></p></section></div>';
  }

  /* ---------- Router ---------- */

  function route() {
    const hash = window.location.hash || '#/';
    if (hash === '#/' || hash === '#' || hash === '') {
      renderHome();
      return;
    }
    const match = hash.match(/^#\/lesson\/([A-Za-z0-9_-]+)$/);
    if (match) {
      renderLesson(match[1]);
      return;
    }
    renderMissing();
  }

  /* ---------- Top navigation ---------- */

  function handleNavClick(e) {
    const link = e.currentTarget;
    const kind = link.getAttribute('data-nav');
    const current = window.location.hash || '#/';
    if (kind === 'home') {
      e.preventDefault();
      scrollTarget = null;
      if (current === '#/') renderHome();
      else window.location.hash = '#/';
    } else if (kind === 'curriculum') {
      e.preventDefault();
      if (current === '#/') {
        const el = document.getElementById('curriculum');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        scrollTarget = 'curriculum';
        window.location.hash = '#/';
      }
    } else if (kind === 'start') {
      e.preventDefault();
      if (ordered.length === 0) return;
      const target = '#/lesson/' + ordered[0].lesson.id;
      if (current === target) renderLesson(ordered[0].lesson.id);
      else window.location.hash = target;
    }
  }

  document.querySelectorAll('[data-nav]').forEach(function (link) {
    link.addEventListener('click', handleNavClick);
  });

  window.addEventListener('hashchange', route);

  if (ordered.length === 0) {
    app.innerHTML = '<div class="page"><section class="hero"><h1>No lessons loaded.</h1><p class="lead">Check that the data files are loaded in index.html.</p></section></div>';
    return;
  }

  if (window.LuauRunner && window.LuauRunner.warmUp) window.LuauRunner.warmUp();
  route();
})();
