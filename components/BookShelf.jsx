'use client';

import { useState } from 'react';
import { BOOKS } from '../lib/books';
import Reader from './Reader';

const COLORS = ['#1fc99a', '#d9d629', '#e0259f', '#8fc926', '#e02b2b', '#a12be0', '#3fbf4f', '#5b2be0', '#2b6fe0', '#e0862b', '#22b8cf', '#d6456a', '#c9b21f'];

export default function BookShelf() {
  const [current, setCurrent] = useState(2);
  const [open, setOpen] = useState(false);
  const [title, , sections] = BOOKS[current];
  const count = sections ? sections.reduce((n, s) => n + s.items.filter((x) => !x.head).length, 0) : 0;

  return (
    <div id="books">
      <h2>Class 12 chapter books</h2>
      <p className="sub">Pick a book, then open it to read chapter by chapter in English or Hindi.</p>
      <div className="shelf">
        {BOOKS.map(([name, , secs], i) =>
          i === current ? (
            <button key={name} className="cover" aria-pressed="true" data-book={i}>
              <small>Class 12</small>
              <strong>{name}</strong>
              <em>[ {i + 1} ]</em>
            </button>
          ) : (
            <button key={name} className={secs ? 'spine' : 'spine empty-book'} aria-pressed="false" data-book={i}
              style={{ '--k': COLORS[i], '--h': `${210 + ((i * 37) % 70)}px` }} onClick={() => setCurrent(i)}>
              <span>{name}</span>
              <small>{secs ? '●●●' : '○○○'}</small>
            </button>
          ),
        )}
      </div>
      <div className="plank" />
      <div className="book-panel" aria-live="polite">
        <div>
          <h4>{title}</h4>
          <p>{sections ? `${sections.length} chapters · ${count} points and questions · from Integral Education notes` : 'Notes for this book have not been added yet.'}</p>
        </div>
        {sections && <button className="btn primary" id="openBook" onClick={() => setOpen(true)}>Open the lab</button>}
      </div>
      {open && <Reader book={BOOKS[current]} onClose={() => setOpen(false)} />}
    </div>
  );
}
