import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserList from '../components/UserList';

type User = { id: number | string; name: string; email: string };

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then(setUsers)
      .catch(() => setUsers([]));
  }, []);

  return (
    <div>
      <h1>Usuários</h1>
      <UserList users={users} onSelectUser={(id) => navigate(`/users/${id}`)} />
    </div>
  );
}
