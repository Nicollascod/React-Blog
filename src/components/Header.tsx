import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Header() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (document.documentElement.classList.contains('light') ? 'light' : 'dark'));

  useEffect(() => {
    if (theme === 'light') document.documentElement.classList.add('light');
    else document.documentElement.classList.remove('light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') setTheme(stored);
  }, []);

  return (
    <header style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h2 style={{ margin: 0, color: 'var(--text)' }}>React Blog</h2>
        </Link>
        <nav style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Link to="/" style={{ color: 'var(--muted)' }}>Home</Link>
          <Link to="/users" style={{ color: 'var(--muted)' }}>Usuários</Link>
          <button className="btn" onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} style={{ marginLeft: 8 }}>{theme === 'dark' ? 'Light' : 'Dark'}</button>
        </nav>
      </div>
    </header>
  );
}
