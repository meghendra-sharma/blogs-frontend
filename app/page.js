import Link from 'next/link';
import { formatDate, getBlogs } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function BlogsPage() {
  const blogs = await getBlogs();
  return (
    <>
      <h1>Blogs</h1>
      <div className="grid">
        {blogs.map((blog) => (
          <Link key={blog.id} href={`/blogs/${blog.id}`} className="card">
            <img src={blog.image} alt="" width="800" height="450" />
            <div className="card-body">
              <h2>{blog.title}</h2>
              <p>{blog.excerpt}</p>
              <p className="muted">{blog.author} · {formatDate(blog.publishedAt)}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
