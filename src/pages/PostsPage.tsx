import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PostList from '../components/PostList';

type Post = { id: number | string; title: string; body: string };

export default function PostsPage() {
  const { userId } = useParams();
  const [posts, setPosts] = useState<Post[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) return;
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
      .then((res) => res.json())
      .then(setPosts)
      .catch(() => setPosts([]));
  }, [userId]);

  return (
    <div>
      <h2>Posts do usuário {userId}</h2>
      <PostList posts={posts} onSelectPost={(id) => navigate(`/users/${userId}/posts/${id}`)} highlightTitles={true} />
    </div>
  );
}
