/* Shared helpers for Luau output: number formatting like Luau's tostring, value formatting, error cleanup. */

// Formats numbers like Luau's tostring (C's %.14g).
export function fmtNumber(n) {
  if (Number.isNaN(n)) return 'nan';
  if (n === Infinity) return 'inf';
  if (n === -Infinity) return '-inf';
  if (Object.is(n, -0)) return '-0';
  if (Number.isInteger(n) && Math.abs(n) < 1e14) return String(n);
  const s = n.toPrecision(14);
  const parts = s.split('e');
  if (parts[0].indexOf('.') !== -1) {
    parts[0] = parts[0].replace(/0+$/, '').replace(/\.$/, '');
  }
  return parts.length > 1 ? parts[0] + 'e' + parts[1] : parts[0];
}

// Converts Luau values that cross into JavaScript into text like Roblox's tostring.
export function fmt(value) {
  if (value === null || value === undefined) return 'nil';
  const t = typeof value;
  if (t === 'string') return value;
  if (t === 'number') return fmtNumber(value);
  if (t === 'boolean' || t === 'bigint') return String(value);
  if (t === 'function') return 'function';
  if (Array.isArray(value)) return 'table';
  if (t === 'object') {
    if (typeof value.toString === 'function' && value.toString !== Object.prototype.toString) {
      const s = String(value);
      if (s !== '[object Object]') return s;
    }
    return 'table';
  }
  return String(value);
}

export function cleanError(err) {
  const msg = err && err.message ? err.message : String(err);
  return msg.replace(/^\[string "[^"]*"\]:(\d+):/, 'Line $1:');
}
