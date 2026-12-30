'use client';

import { useEffect, useRef, useState } from 'react';
import MathText from './MathText';

// Hindi applies only inside this reader; the rest of the site stays in English.
export default function Reader({ book: [en, hi, sections], onClose }) {
  const dialog = useRef(null);
  const body = useRef(null);
  const [index, setIndex] = useState(0);
  // The reader only mounts after a click, so browser storage is available here.
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('vml-lang') || 'en'; } catch { return 'en'; }
  });
  const section = sections[index];
  const t = (english, hindi) => (lang === 'hi' ? hindi : english);

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  useEffect(() => { body.current.scrollTop = 0; }, [index]);

  function choose(next) {
    setLang(next);
    try { localStorage.setItem('vml-lang', next); } catch {}
  }

  return (
    <dialog id="reader" ref={dialog} lang={lang} aria-labelledby="readerTitle" onClose={onClose}>
      <header>
        <h2 id="readerTitle">{t(en, hi)}</h2>
        <div className="reader-actions">
          <div className="lang" role="group" aria-label="Language / भाषा">
            <button data-lang="en" aria-pressed={lang === 'en'} onClick={() => choose('en')}>EN</button>
            <button data-lang="hi" aria-pressed={lang === 'hi'} onClick={() => choose('hi')}>हिन्दी</button>
          </div>
          <button className="chip" id="readerClose" onClick={() => dialog.current.close()}>{t('Close', 'बंद करें')}</button>
        </div>
      </header>
      <div className="reader-grid">
        <nav id="readerNav" aria-label="Chapters">
          {sections.map((s, i) => (
            <button key={s.id} data-sec={i} aria-pressed={i === index} onClick={() => setIndex(i)}>{t(...s.title)}</button>
          ))}
        </nav>
        <div id="readerBody" ref={body}>
          <h3>{t(...section.title)}</h3>
          {section.items.map((item, i) =>
            item.head ? (
              <h4 key={`${section.id}-${i}`}>{t(...item.head)}</h4>
            ) : (
              <article className="item" key={`${section.id}-${i}`}>
                <b>{item.n}</b>
                <div>
                  <p><MathText text={t(item.en, item.hi)} /></p>
                  {item.note && (
                    <p className="flag"><strong>{t('Please check', 'कृपया जाँचें')}:</strong> <MathText text={t(...item.note)} /></p>
                  )}
                </div>
              </article>
            ),
          )}
          <div className="pager">
            {index > 0 ? <button className="chip" onClick={() => setIndex(index - 1)}>{t('Previous chapter', 'पिछला अध्याय')}</button> : <span />}
            {index < sections.length - 1 && <button className="chip" onClick={() => setIndex(index + 1)}>{t('Next chapter', 'अगला अध्याय')}</button>}
          </div>
        </div>
      </div>
    </dialog>
  );
}
