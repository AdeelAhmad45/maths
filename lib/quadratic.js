export const fmt = (v) => String(Math.round(v * 100) / 100 || 0).replace('-', '−');

function term(v, symbol, first) {
  if (v === 0) return '';
  const sign = first ? (v < 0 ? '−' : '') : v < 0 ? ' − ' : ' + ';
  return `${sign}${Math.abs(v) === 1 && symbol ? '' : Math.abs(v)}${symbol}`;
}

export function analyse({ a, b, c }) {
  const D = b * b - 4 * a * c;
  const equation = `y = ${term(a, 'x²', true) + term(b, 'x', a === 0) + term(c, '', a === 0 && b === 0) || '0'}`;

  let roots = [];
  if (a !== 0 && D >= 0) {
    roots = D === 0 ? [-b / (2 * a)] : [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((p, q) => p - q);
  }
  if (a === 0 && b !== 0) roots = [-c / b];

  const h = a ? -b / (2 * a) : 0;
  const k = a ? a * h * h + b * h + c : 0;
  const everywhere = a === 0 && b === 0 && c === 0;
  const lead = a === 1 ? '' : a === -1 ? '−' : fmt(a);
  const square = h === 0 ? 'x²' : `(x ${h < 0 ? '+' : '−'} ${fmt(Math.abs(h))})²`;
  const shift = k === 0 ? '' : ` ${k < 0 ? '−' : '+'} ${fmt(Math.abs(k))}`;

  return {
    equation,
    roots,
    vertex: a ? [h, k] : null,
    readouts: [
      ['Vertex', a ? `(${fmt(h)}, ${fmt(k)})` : '—'],
      ['Axis of symmetry', a ? `x = ${fmt(h)}` : '—'],
      ['Discriminant b² − 4ac', a ? fmt(D) : '—'],
      ['Real roots', everywhere ? '∞' : String(roots.length)],
      ['Roots', roots.length ? roots.map((r) => `x = ${fmt(r)}`).join(', ') : everywhere ? 'x ∈ ℝ' : '—', true],
      ['Vertex form', a ? `y = ${lead}${square}${shift}` : '—', true],
    ],
  };
}
