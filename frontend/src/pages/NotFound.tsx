import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 font-display tracking-tight text-4xl font-semibold">Page not found</h1>
      <Link to="/" className="mt-8 bg-accent px-6 py-3 font-medium text-accent-ink">
        Back to portfolio
      </Link>
    </main>
  );
}
