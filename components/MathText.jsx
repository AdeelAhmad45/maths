// M[a,b;c,d] renders as a matrix, D[a,b;c,d] as a determinant.
const PATTERN = /([MD])\[([^\[\]]*)\]/g;

export default function MathText({ text }) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(PATTERN)) {
    const [whole, type, body] = match;
    const rows = body.split(';').map((row) => row.split(','));
    const label = `${type === 'D' ? 'determinant' : 'matrix'} ${rows.map((r) => r.join(', ')).join('; ')}`;
    parts.push(text.slice(last, match.index));
    parts.push(
      <span key={match.index} className={type === 'D' ? 'mx det' : 'mx'} role="math" aria-label={label} style={{ '--c': rows[0].length }}>
        {rows.flat().map((cell, i) => <span key={i}>{cell}</span>)}
      </span>,
    );
    last = match.index + whole.length;
  }
  parts.push(text.slice(last));
  return parts;
}
