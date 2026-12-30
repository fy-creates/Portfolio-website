import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ThemeToggle from '../components/ui/ThemeToggle';
import { adminLogin } from '../services/api';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await adminLogin(password);
      navigate('/admin');
    } catch (err) {
      setError(err instanceof TypeError ? 'Cannot reach the server.' : (err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <div className="absolute right-4 top-4"><ThemeToggle /></div>
      <div className="w-full max-w-xs">
        <h1 className="font-display text-2xl font-semibold tracking-tight">Admin sign in</h1>
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <label className="block text-sm text-muted">
            Password
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              className="mt-2 w-full rounded-sm border border-line bg-surface px-3 py-2 text-fg focus:border-accent"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-muted">
            <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
            Show password
          </label>
          <p role="alert" className="min-h-5 text-sm text-red-500">{error}</p>
          <button type="submit" disabled={loading} className="w-full rounded-sm bg-accent py-2 font-medium text-accent-ink disabled:opacity-50">
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <Link to="/" className="mt-6 block text-sm text-muted hover:text-fg">Back to portfolio</Link>
      </div>
    </main>
  );
}
