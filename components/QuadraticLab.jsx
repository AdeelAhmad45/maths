'use client';

import { useState } from 'react';
import Experiments from './Experiments';
import QuadraticGraph from './QuadraticGraph';
import { analyse, fmt } from '../lib/quadratic';

const START = { a: 1, b: -2, c: -3 };
const SLIDERS = [
  ['a', 'a (opening)', 4, 0.25],
  ['b', 'b (shift)', 8, 0.5],
  ['c', 'c (y-intercept)', 5, 0.5],
];

export default function QuadraticLab() {
  const [values, setValues] = useState(START);
  const { equation, vertex, roots, readouts } = analyse(values);

  return (
    <section className="block" id="quadratic">
      <div className="wrap">
        <h2>Quadratic Equation Visual Lab</h2>
        <p className="sub math">y = ax² + bx + c</p>
        <div className="bench">
          <div className="graph-panel">
            <div className="eq math" aria-live="polite">{equation}</div>
            <QuadraticGraph {...values} vertex={vertex} roots={roots} label={`Graph of ${equation}`} />
            <ul className="legend">
              <li>Parabola</li>
              <li className="l-axis">Axis of symmetry</li>
              <li className="l-vertex">Vertex and y-intercept</li>
              <li className="l-root">Real roots</li>
            </ul>
          </div>
          <div className="controls">
            {SLIDERS.map(([key, label, max, step]) => (
              <label className="control" key={key}>
                <span><b>{label}</b><output>{fmt(values[key])}</output></span>
                <input type="range" id={`q${key}`} min={-max} max={max} step={step} value={values[key]}
                  onChange={(e) => setValues({ ...values, [key]: Number(e.target.value) })} />
              </label>
            ))}
            <button className="btn ghost wide" id="qReset" onClick={() => setValues(START)}>Reset</button>
            <dl className="readouts" aria-live="polite">
              {readouts.map(([term, value, full]) => (
                <div key={term} className={full ? 'full' : undefined}><dt>{term}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </div>
        <Experiments />
      </div>
    </section>
  );
}
