export default function Header() {
  return (
<header className="nav"><div className="wrap nav-row"><a className="logo" href="#home"><svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" /><path d="M4 22H28M16 4V28" className="ax" /><path d="M7 7Q16 39 25 7" className="cv" /></svg>{" VISUAL MATH LAB "}</a><nav id="menu" className="menu" aria-label="Main"><a href="#home">Home</a><a href="#class-11">Class 11</a><a href="#class-12">Class 12</a><a href="#jee">JEE Preparation</a><a href="#labs">Explore Labs</a></nav>
<div className="nav-actions"><a className="icon-btn" href="#labs" aria-label="Find a lab"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5L21 21" /></svg></a><a className="btn primary small" href="#paths">Get Started</a></div>
</div>
</header>

  );
}
