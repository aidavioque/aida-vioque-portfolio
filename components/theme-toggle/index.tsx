'use client';

import { useEffect, useState } from 'react';

const ThemeToggle = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
    // enable smooth colour transitions only after first paint
    const id = requestAnimationFrame(() =>
      document.documentElement.classList.add('theme-ready'),
    );
    return () => cancelAnimationFrame(id);
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch (e) {
      /* ignore */
    }
    setDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-toggle"
      role="switch"
      aria-checked={dark}
      aria-label="Toggle dark mode"
    >
      <span
        className="theme-toggle__star"
        style={{ width: 2, height: 2, top: 9, left: 13 }}
      />
      <span
        className="theme-toggle__star"
        style={{ width: 3, height: 3, top: 17, left: 19 }}
      />
      <span
        className="theme-toggle__star"
        style={{ width: 2, height: 2, top: 21, left: 11 }}
      />
      <span className="theme-toggle__knob">
        <svg
          className="theme-toggle__icon theme-toggle__icon--sun"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#8a6400"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4.2" fill="#8a6400" stroke="none" />
          <path d="M12 1.6v2.6M12 19.8v2.6M4.2 4.2l1.9 1.9M17.9 17.9l1.9 1.9M1.6 12h2.6M19.8 12h2.6M4.2 19.8l1.9-1.9M17.9 6.1l1.9-1.9" />
        </svg>
        <svg
          className="theme-toggle__icon theme-toggle__icon--moon"
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="#33403f"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      </span>
    </button>
  );
};

export default ThemeToggle;
