'use client';
import { useState } from 'react';
import s from './bench.module.css';
// "Tidy up" straightens every object on the mat; press again to put them back as they were.
export function TidyButton() {
  const [tidy, setTidy] = useState(false);
  return (
    <button
      type="button"
      className={s.btn}
      aria-pressed={tidy}
      onClick={() => {
        const next = !tidy;
        setTidy(next);
        document.getElementById('bench-mat')?.toggleAttribute('data-tidy', next);
      }}
    >
      {tidy ? 'Mess it up' : 'Tidy up'}
    </button>
  );
}
