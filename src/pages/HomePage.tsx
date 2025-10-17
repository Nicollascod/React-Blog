import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';

type Post = { id: number | string; userId: number | string; title: string; body: string };
type User = { id: number | string; name: string };

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const limit = 10;
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    // fetch users once
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then(setUsers)
      .catch(() => setUsers([]));
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${limit}&_page=${page}`)
      .then((res) => res.json())
      .then((data: Post[]) => {
        if (cancelled) return;
        setPosts((prev) => (page === 1 ? data : prev.concat(data)));
        setHasMore(data.length === limit);
      })
      .catch(() => {
        if (cancelled) return;
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page]);

  const findAuthorName = (userId: number | string) => {
    const u = users.find((x) => String(x.id) === String(userId));
    return u ? u.name : 'Desconhecido';
  };

  return (
    <div className="container layout grid-two">
      <main>
        <div className="hero">
          <h1 style={{ margin: 0 }}>Últimos posts</h1>
          <p style={{ margin: 0, color: 'var(--muted)' }}>Acompanhe os posts mais recentes e descubra novos autores.</p>
        </div>

        <Card>
          {posts.map((post) => (
            <div key={post.id} className="post-item">
              <Link className="post-title" to={`/users/${post.userId}/posts/${post.id}`}>
                {post.title}
              </Link>
              <div style={{ marginTop: 6 }}>
                por <Link className="author-link" to={`/users/${post.userId}`}>{findAuthorName(post.userId)}</Link>
              </div>
            </div>
          ))}

          <div style={{ marginTop: 12, textAlign: 'center' }}>
            {loading ? (
              <button className="btn" disabled><span style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: 8 }}><svg style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="none" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" strokeDasharray="31.4 31.4"/></svg></span>Carregando...</button>
            ) : hasMore ? (
              <button className="btn btn-primary" onClick={() => setPage((p) => p + 1)}>Carregar mais</button>
            ) : (
              <div style={{ color: '#9aa' }}>Fim da lista</div>
            )}
          </div>
        </Card>
      </main>

      <aside>
        <Sidebar authors={users.slice(0, 8)} />
      </aside>
    </div>
  );
}
