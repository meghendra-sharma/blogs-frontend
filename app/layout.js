import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'Microservice Practice',
  description: 'Blogs and user profiles served by separate services',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <Link href="/" className="brand">Microservice Practice</Link>
            <Link href="/">Blogs</Link>
            <Link href="/users">Users</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
