import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, getUser } from '@/lib/api';

export default async function UserPage({ params }) {
  const { id } = await params;
  const user = await getUser(id);
  if (!user) notFound();
  const { profile } = user;

  return (
    <article className="narrow">
      <Link href="/users">← All users</Link>
      <div className="profile-head">
        <img src={user.avatar} alt="" width="96" height="96" className="avatar" />
        <div>
          <h1>{user.name}</h1>
          <p className="muted">@{user.username} · {profile.role}</p>
        </div>
      </div>
      <p>{profile.bio}</p>
      <dl>
        <dt>Email</dt>
        <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
        <dt>Location</dt>
        <dd>{profile.location}</dd>
        <dt>Skills</dt>
        <dd>{profile.skills.join(', ')}</dd>
        <dt>Joined</dt>
        <dd>{formatDate(profile.joinedAt)}</dd>
      </dl>
    </article>
  );
}
