type User = {
  id: number | string;
  name: string;
  email: string;
};

type UserListProps = {
  users: User[];
  onSelectUser: (id: number | string) => void;
};

function UserList({ users, onSelectUser }: UserListProps) {
  return (
    <div className="card">
      {users.map((user: User) => (
        <div key={user.id} className="post-item" onClick={() => onSelectUser(user.id)}>
          <div style={{ fontWeight: 700 }}>{user.name}</div>
          <div style={{ color: '#9aa' }}>{user.email}</div>
        </div>
      ))}
    </div>
  );
}

export default UserList;
