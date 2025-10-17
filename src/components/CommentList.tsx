type Comment = {
  id: number | string;
  name: string;
  email: string;
  body: string;
};

type CommentListProps = {
  comments: Comment[];
};

function CommentList({ comments }: CommentListProps) {
  return (
    <div>
      {comments.map((comment: Comment) => (
        <div key={comment.id} className="comment">
          <div style={{ fontWeight: 700 }}>{comment.name} <span style={{ color: '#9aa', fontWeight: 400 }}>({comment.email})</span></div>
          <div style={{ marginTop: 6 }}>{comment.body}</div>
        </div>
      ))}
    </div>
  );
}

export default CommentList;
