type Post = {
  id: number | string;
  title: string;
  body: string;
};

type PostListProps = {
  posts: Post[];
  onSelectPost: (id: number | string) => void;
  highlightTitles?: boolean;
};

function PostList({ posts, onSelectPost, highlightTitles = false }: PostListProps) {
  return (
    <div className="card">
      {posts.map((post: Post) => (
        <div key={post.id} className="post-item" onClick={() => onSelectPost(post.id)}>
          <div className={`post-title ${highlightTitles ? 'highlighted' : ''}`}>{post.title}</div>
          <p style={{ marginTop: 8 }}>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default PostList;
