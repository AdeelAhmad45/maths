const X = (x) => (x + 9) * 40;
const Y = (y) => 480 - (y + 6) * 40;
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

export default function QuadraticGraph({ a, b, c, roots, vertex, label }) {
  const path = range(0, 360)
    .map((i) => {
      const x = -9 + i / 20;
      const y = Math.max(-2000, Math.min(2000, Y(a * x * x + b * x + c)));
      return `${i ? 'L' : 'M'}${X(x).toFixed(1)},${y.toFixed(1)}`;
    })
    .join('');
  const dot = (x, y, className, key) => <circle key={key} className={className} cx={X(x)} cy={Y(y)} r="6" />;

  return (
    <svg className="plot" viewBox="0 0 720 480" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      {range(-9, 9).map((i) => <path key={`v${i}`} className="g" d={`M${X(i)},0V480`} />)}
      {range(-6, 6).map((j) => <path key={`h${j}`} className="g" d={`M0,${Y(j)}H720`} />)}
      <path className="axis" d={`M0,${Y(0)}H720M${X(0)},0V480`} />
      {range(-8, 8).filter(Boolean).map((i) => <text key={`x${i}`} x={X(i)} y={Y(0) + 16} textAnchor="middle">{i}</text>)}
      {range(-5, 5).filter(Boolean).map((j) => <text key={`y${j}`} x={X(0) - 6} y={Y(j) + 4} textAnchor="end">{j}</text>)}
      <text className="label x-wide" x="706" y={Y(0) - 8}>x</text>
      <text className="label x-narrow" x={X(5.3)} y={Y(0) - 8}>x</text>
      <text className="label" x={X(0) + 8} y="14">y</text>
      <path className="curve" d={path} />
      {vertex && <path className="dash-line" d={`M${X(vertex[0])},0V480`} />}
      {vertex && dot(vertex[0], vertex[1], 'dot')}
      {dot(0, c, 'dot')}
      {roots.map((r) => dot(r, 0, 'dot b', `r${r}`))}
    </svg>
  );
}