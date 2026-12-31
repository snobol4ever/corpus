// Small helpers shared by the grammar sources.
export const esc = (s) => s.replace(/[.*+?^$(){}|[\]\\\/-]/g, (c) => '\\' + c);
// An alternation of words, the longest first so that no word hides a longer one.
export const alt = (list) => [...new Set(list)].sort((a, b) => b.length - a.length || (a < b ? -1 : 1)).map(esc).join('|');
export const cap = (...names) => Object.fromEntries(names.map((n, i) => [String(i + 1), n ? { name: n } : null]).filter(([, v]) => v));
export const cap0 = (name) => ({ 0: { name } });
