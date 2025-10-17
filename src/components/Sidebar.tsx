import { Link } from 'react-router-dom';

type Props = {
  authors: { id: number | string; name: string }[];
};

export default function Sidebar({ authors }: Props) {
  return (
    <aside className="sidebar">
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Autores em destaque</h3>
        <ul style={{ paddingLeft: 0, listStyle: 'none', margin: 0 }}>
          {authors.map((a) => (
            <li key={a.id} style={{ margin: '8px 0' }}>
              <Link to={`/users/${a.id}`} aria-label={`Ver posts de ${a.name}`}>{a.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
