import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import CommentList from '../components/CommentList';
import { useToast } from '../components/toastCommon';
import Card from '../components/Card';

type Post = { id: number | string; userId?: number | string; title: string; body: string };
type Comment = { id: number | string; name: string; email: string; body: string; approved?: boolean; postId?: number | string };
type User = { id: number | string; name: string; email?: string };

export default function PostDetailPage() {
  const { postId } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]); // approved comments
  const [pendingComments, setPendingComments] = useState<Comment[]>([]); // submitted but not approved
  const [author, setAuthor] = useState<User | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const toast = useToast();

  useEffect(() => {
    if (!postId) return;
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then((res) => res.json())
      .then(setPost)
      .catch(() => setPost(null));

    fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
      .then((res) => res.json())
      .then((data: Comment[]) => {
        // treat fetched comments as approved (mock API doesn't provide approval)
        const approved = data.filter((c) => c.approved !== false);
        setComments(approved);
      })
      .catch(() => setComments([]));
  }, [postId]);

  useEffect(() => {
    if (!post || !post.userId) return;
    fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`)
      .then((res) => res.json())
      .then(setAuthor)
      .catch(() => setAuthor(null));
  }, [post]);

  if (!post) return <div style={{ padding: 20, textAlign: 'center' }}><svg style={{ width: 40, height: 40, animation: 'spin 1s linear infinite' }} viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="none" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" strokeDasharray="31.4 31.4"/></svg></div>;

  return (
    <Card className="post-detail fade-enter-active">
      <div style={{ marginBottom: 12 }}>
        <Link to={`/users/${post.userId ?? ''}`}>← Voltar aos posts do usuário</Link>
      </div>

      <h3>{post.title}</h3>
      <div style={{ color: 'var(--muted)', marginBottom: 8 }}>
        por {author ? <Link to={`/users/${author.id}`}>{author.name}</Link> : 'Desconhecido'}
      </div>
      <p style={{ lineHeight: 1.7 }}>{post.body}</p>
      <h4>Comentários</h4>
      <CommentList comments={comments} />

      {pendingComments.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <Card style={{ borderStyle: 'dashed', background: 'var(--muted-bg)' }}>
            <strong>Comentários pendentes</strong>
            <div style={{ marginTop: 8 }}>
              {pendingComments.map((pc) => (
                <div key={pc.id} style={{ marginBottom: 8 }}>
                  <div style={{ fontWeight: 600 }}>{pc.name} (aguardando aprovação)</div>
                  <div style={{ color: 'var(--muted)' }}>{pc.body}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      <div style={{ marginTop: 16 }}>
        <h4>Deixe um comentário</h4>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setSubmitError(null);

            if (!name.trim() || !email.trim() || !bodyText.trim()) {
              setSubmitError('Por favor preencha nome, e-mail e comentário.');
              return;
            }

            // simple email validation
            if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
              setSubmitError('Por favor informe um e-mail válido.');
              return;
            }

            setSubmitting(true);
            try {
              const res = await fetch('https://jsonplaceholder.typicode.com/comments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, body: bodyText, postId: post.id }),
              });
              const created = await res.json();

              // mark as not approved (awaiting moderation) and keep in pending
              const pending = { ...created, approved: false, postId: post.id } as Comment;
              setPendingComments((c) => [pending, ...c]);
              toast.show('Comentário enviado e está aguardando aprovação.', 'success');

              // reset form
              setName('');
              setEmail('');
              setBodyText('');
            } catch {
              setSubmitError('Erro ao enviar comentário. Tente novamente.');
              toast.show('Erro ao enviar comentário.', 'error');
            } finally {
              setSubmitting(false);
            }
          }}
        >
          <div style={{ marginBottom: 8 }}>
            <input placeholder="Nome" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div style={{ marginBottom: 8 }}>
            <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div style={{ marginBottom: 8 }}>
            <textarea placeholder="Comentário" value={bodyText} onChange={(e) => setBodyText(e.target.value)} rows={4} />
          </div>

          {submitError && <div style={{ color: 'red', marginBottom: 8 }}>{submitError}</div>}

          <div>
            <button className="btn btn-primary" type="submit" disabled={submitting}>{submitting ? 'Enviando...' : 'Enviar comentário'}</button>
          </div>
        </form>
      </div>
    </Card>
  );
}
