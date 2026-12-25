'use client';

// Shown when a service is down; the rest of the site keeps working
export default function ErrorPage() {
  return (
    <>
      <h1>Service unavailable</h1>
      <p>We could not load this page right now.</p>
      <button onClick={() => window.location.reload()}>Try again</button>
    </>
  );
}
