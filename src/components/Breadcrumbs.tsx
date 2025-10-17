import { Link, useLocation } from 'react-router-dom';

export default function Breadcrumbs() {
  const loc = useLocation();
  const parts = loc.pathname.split('/').filter(Boolean);
  return (
    <div style={{ marginBottom: 10, color: '#9aa' }}>
      <Link to="/" style={{ color: '#9fb6ff' }}>Início</Link>
      {parts.map((p, i) => (
        <span key={i}> / <Link to={`/${parts.slice(0, i + 1).join('/')}`} style={{ color: '#9fb6ff' }}>{decodeURIComponent(p)}</Link></span>
      ))}
    </div>
  );
}
