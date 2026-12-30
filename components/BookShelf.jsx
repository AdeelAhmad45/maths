'use client';

import { useEffect, useRef, useState } from 'react';
import { BOOKS } from '../lib/books';
import Reader from './Reader';

// [spine colour, title colour] for each book, in order
const COLORS = [
  ['#f26a21', '#fff'], ['#e81fa8', '#fff'], ['#1fd695', '#10131c'], ['#ee1fee', '#fff'], ['#2323e8', '#fff'],
  ['#f0215f', '#fff'], ['#a91fee', '#fff'], ['#22a7f0', '#10131c'], ['#d9991f', '#10131c'], ['#5cd61f', '#10131c'],
  ['#e02b2b', '#fff'], ['#d9d629', '#10131c'], ['#5b2be0', '#fff'],
];
// Tallest spine is 280px, matching the open book cover
const HEIGHTS = [248, 218, 278, 266, 268, 258, 278, 258, 238, 238, 272, 226, 254];

export default function BookShelf() {
  const [current, setCurrent] = useState(null); // every book starts closed
  const [open, setOpen] = useState(false);
  const shelf = useRef(null);
  const picked = useRef(false);

  // After a tap, scroll the shelf so the whole cover is visible.
  useEffect(() => {
    if (!picked.current || current === null) return;
    const box = shelf.current;
    const cover = box.querySelector('.cover');
    const left = cover.getBoundingClientRect().left - box.getBoundingClientRect().left;
    box.scrollBy({ left: left - (box.clientWidth - cover.offsetWidth) / 2, behavior: 'smooth' });
    cover.focus({ preventScroll: true });
  }, [current]);

  function pick(i) {
    picked.current = true;
    setCurrent(i);
  }

  const [title, , sections] = current === null ? [] : BOOKS[current];
  const count = sections ? sections.reduce((n, s) => n + s.items.filter((x) => !x.head).length, 0) : 0;

  return (
    <div id="books">
      <div className="shelf-head">
        <h2>Class 12 chapter books</h2>
        <span>{BOOKS.length} books</span>
      </div>
      <p className="sub">Pick a book, then open it to read chapter by chapter in English or Hindi.</p>
      <div className="shelf" ref={shelf}>
        {BOOKS.map(([name, , secs], i) =>
          i === current ? (
            <button key={name} className="cover" aria-pressed="true" data-book={i} title="Close this book" onClick={() => setCurrent(null)}>
              <small>Class 12</small>
              <strong>{name}</strong>
              <em>[ {i + 1} ]</em>
            </button>
          ) : (
            <button key={name} className={secs ? 'spine has-badge' : 'spine'} aria-pressed="false" data-book={i}
              aria-label={secs ? `${name}, notes available` : `${name}, notes coming soon`}
              style={{ '--k': COLORS[i][0], '--ink': COLORS[i][1], '--h': `${HEIGHTS[i]}px` }} onClick={() => pick(i)}>
              {secs && <b className="badge">NEW</b>}
              <span>{name}</span>
              <small className="foot-mark">CH {i + 1}<i>{secs ? '●●●' : '○○○'}</i></small>
            </button>
          ),
        )}
      </div>
      <div className="plank" />
      {current !== null && (
        <div className="book-panel" aria-live="polite">
          <div>
            <h4>{title}</h4>
            <p>{sections ? `${sections.length} chapters · ${count} points and questions · from Integral Education notes` : 'Notes for this book have not been added yet.'}</p>
          </div>
          {sections && <button className="btn primary" id="openBook" onClick={() => setOpen(true)}>Open the lab</button>}
        </div>
      )}
      {open && <Reader book={BOOKS[current]} onClose={() => setOpen(false)} />}
    </div>
  );
}