'use client';

import { useEffect, useState } from 'react';

const LINKS = [
  ['#home', 'Home'],
  ['#class-11', 'Class 11'],
  ['#class-12', 'Class 12'],
  ['#jee', 'JEE Preparation'],
  ['#labs', 'Explore Labs'],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a className="logo" href="#home" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="8" />
            <path d="M4 22H28M16 4V28" className="ax" />
            <path d="M7 7Q16 39 25 7" className="cv" />
          </svg>
          VISUAL MATH LAB
        </a>
        <nav id="menu" className={open ? 'menu open' : 'menu'} aria-label="Main">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn primary menu-cta" href="#paths" onClick={() => setOpen(false)}>Get Started</a>
        </nav>
        <div className="nav-actions">
          <a className="icon-btn" href="#labs" aria-label="Find a lab">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5L21 21" /></svg>
          </a>
          <a className="btn primary small" href="#paths">Get Started</a>
          <button className="icon-btn burger" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7H20M4 12H20M4 17H20" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}