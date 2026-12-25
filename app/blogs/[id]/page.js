import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, getBlog } from '@/lib/api';

export default async function BlogPage({ params }) {
  const { id } = await params;
  const blog = await getBlog(id);
  if (!blog) notFound();

  return (
    <article className="narrow">
      <Link href="/">← All blogs</Link>
      <h1>{blog.title}</h1>
      <p className="muted">{blog.author} · {formatDate(blog.publishedAt)}</p>
      <img src={blog.image} alt="" width="800" height="450" />
      {blog.content.split('\n\n').map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </article>
  );
}
