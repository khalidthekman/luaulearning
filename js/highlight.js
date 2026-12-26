/* Small Luau syntax highlighter and inline text formatter. */
(function () {
  'use strict';

  const KEYWORDS = new Set([
    'and', 'break', 'do', 'else', 'elseif', 'end', 'false', 'for', 'function', 'if', 'in',
    'local', 'nil', 'not', 'or', 'repeat', 'return', 'then', 'true', 'until', 'while',
    'continue', 'const', 'type', 'export',
  ]);

  const BUILTINS = new Set([
    'print', 'error', 'assert', 'pcall', 'xpcall', 'pairs', 'ipairs', 'next', 'select',
    'tostring', 'tonumber', 'type', 'typeof', 'setmetatable', 'getmetatable', 'rawget',
    'rawset', 'rawequal', 'rawlen', 'require', 'unpack', 'warn', 'task', 'table', 'string',
    'math', 'os', 'coroutine', 'bit32', 'utf8', 'buffer', 'vector', 'game', 'workspace',
    'script', 'Instance', 'Enum', 'Color3', 'Vector3', 'CFrame', 'UDim2',
  ]);

  // Order matters: long comments and long strings before their short forms.
  const TOKEN_RE = /(--\[(=*)\[[\s\S]*?\]\2\]|--[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`|\[(=*)\[[\s\S]*?\]\3\]|\b0[xX][0-9a-fA-F_]+\b|\b0[bB][01_]+\b|\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?\b|[A-Za-z_][A-Za-z0-9_]*)/g;

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightLuau(code) {
    const src = String(code == null ? '' : code);
    let out = '';
    let last = 0;
    let match;
    TOKEN_RE.lastIndex = 0;
    while ((match = TOKEN_RE.exec(src)) !== null) {
      out += escapeHtml(src.slice(last, match.index));
      const tok = match[0];
      let cls = '';
      if (tok.slice(0, 2) === '--') {
        cls = 'tok-com';
      } else if (tok[0] === '"' || tok[0] === "'" || tok[0] === '`' || tok[0] === '[') {
        cls = 'tok-str';
      } else if (tok[0] >= '0' && tok[0] <= '9') {
        cls = 'tok-num';
      } else if (KEYWORDS.has(tok)) {
        cls = 'tok-kw';
      } else if (BUILTINS.has(tok)) {
        cls = 'tok-bi';
      } else {
        const rest = src.slice(TOKEN_RE.lastIndex);
        if (/^\s*[({]/.test(rest) || /^\s*["']/.test(rest)) cls = 'tok-fn';
      }
      out += cls ? '<span class="' + cls + '">' + escapeHtml(tok) + '</span>' : escapeHtml(tok);
      last = match.index + tok.length;
    }
    out += escapeHtml(src.slice(last));
    return out;
  }

  // Escapes HTML, then converts `code`, **bold**, and *italic*.
  function inlineMd(text) {
    const parts = String(text == null ? '' : text).split('`');
    let out = '';
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 1) {
        out += '<code>' + escapeHtml(parts[i]) + '</code>';
      } else {
        out += escapeHtml(parts[i])
          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
          .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
      }
    }
    return out;
  }

  function paragraphsHtml(text) {
    return String(text == null ? '' : text)
      .split(/\n\s*\n/)
      .map(function (p) { return p.trim(); })
      .filter(function (p) { return p.length > 0; })
      .map(function (p) { return '<p>' + inlineMd(p) + '</p>'; })
      .join('');
  }

  window.highlightLuau = highlightLuau;
  window.escapeHtml = escapeHtml;
  window.inlineMd = inlineMd;
  window.paragraphsHtml = paragraphsHtml;
})();
