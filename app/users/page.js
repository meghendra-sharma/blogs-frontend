import Link from 'next/link';
import { getUsers } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function UsersPage() {
  const users = await getUsers();
  return (
    <>
      <h1>Users</h1>
      <div className="grid">
        {users.map((user) => (
          <Link key={user.id} href={`/users/${user.id}`} className="card user">
            <img src={user.avatar} alt="" width="64" height="64" className="avatar" />
            <div>
              <h2>{user.name}</h2>
              <p className="muted">@{user.username}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
