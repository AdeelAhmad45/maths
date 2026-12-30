export default function JeeDashboard() {
  return (
<section className="block" id="jee"><div className="wrap"><h2>JEE preparation dashboard</h2>
<p className="sub">A preview using original sample questions written for this prototype.</p>
<div className="dash"><ul className="tabs"><li className="on">JEE Main practice</li>
<li>JEE Advanced challenges</li>
<li>Topic-wise practice</li>
<li>Timed challenges</li>
<li>Previous year questions</li>
</ul>
<div className="dash-body"><fieldset className="q"><legend><b>Question 1</b>{" "}<span className="tag">Quadratic Equations</span>{" "}<span className="tag Easy">Easy</span></legend><p className="prompt">{"If x² − kx + 9 = 0 has equal real roots and k > 0, then k equals"}</p>
<div className="options"><label><input type="radio" name="q1" />3</label><label><input type="radio" name="q1" />6</label><label><input type="radio" name="q1" />9</label><label><input type="radio" name="q1" />18</label></div>
<details><summary>Show answer and explanation</summary><p className="explain">{"Answer: 6. Equal roots need b² − 4ac = 0, so k² − 36 = 0. Since k > 0, k = 6."}</p>
</details>
</fieldset>
<fieldset className="q"><legend><b>Question 2</b>{" "}<span className="tag">Calculus</span>{" "}<span className="tag Medium">Medium</span></legend><p className="prompt">The value of ∫₀<sup>π</sup>{" x sin x dx is"}</p>
<div className="options"><label><input type="radio" name="q2" />2π</label><label><input type="radio" name="q2" />π/2</label><label><input type="radio" name="q2" />π</label><label><input type="radio" name="q2" />0</label></div>
<details><summary>Show answer and explanation</summary><p className="explain">Answer: π. By parts, the integral is [−x cos x + sin x] from 0 to π, which equals π.</p>
</details>
</fieldset>
</div>
</div>
</div>
</section>

  );
}
