import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../components/ui/ThemeToggle';
import { fetchDashboard, logout } from '../services/api';

type Message = { id: number; name: string; email: string; message: string; createdAt: string };
type Stats = { totalViews: number; uniqueVisitors: number; totalMessages: number };

const button = 'rounded-sm border border-line px-3 py-1.5 text-sm hover:border-accent hover:text-accent';

export default function AdminDashboard() {
  const [data, setData] = useState<{ messages: Message[]; stats: Stats } | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const signOut = useCallback(() => {
    logout();
    navigate('/admin/login');
  }, [navigate]);

  const load = useCallback(async () => {
    try {
      setData(await fetchDashboard());
      setError('');
    } catch (err) {
      if ((err as Error).message === 'Unauthorized') signOut();
      else setError(err instanceof TypeError ? 'Cannot reach the server.' : (err as Error).message);
    } finally {
      setLoading(false);
    }
  }, [signOut]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch on mount
    load();
  }, [load]);

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight">Dashboard</h1>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button type="button" onClick={() => { setLoading(true); load(); }} disabled={loading} className={button}>
            {loading ? 'Loading…' : 'Refresh'}
          </button>
          <button type="button" onClick={signOut} className={button}>Sign out</button>
        </div>
      </div>

      {error && <p role="alert" className="mt-6 text-sm text-red-500">{error}</p>}

      {data && (
        <>
          <h2 className="mb-4 mt-10 font-display text-lg font-semibold">Visits</h2>
          <table className="table">
            <tbody>
              <tr><th scope="row">Total views</th><td>{data.stats.totalViews}</td></tr>
              <tr><th scope="row">Unique visitors</th><td>{data.stats.uniqueVisitors}</td></tr>
              <tr><th scope="row">Messages</th><td>{data.stats.totalMessages}</td></tr>
            </tbody>
          </table>

          <h2 className="mb-4 mt-10 font-display text-lg font-semibold">Messages</h2>
          {data.messages.length === 0 ? (
            <p className="text-muted">No messages.</p>
          ) : (
            <table className="table">
              <thead>
                <tr><th scope="col">From</th><th scope="col">Message</th></tr>
              </thead>
              <tbody>
                {data.messages.map((m) => (
                  <tr key={m.id}>
                    <th scope="row">
                      {m.name}
                      <a href={`mailto:${m.email}`} className="block break-all text-sm font-normal text-accent underline">{m.email}</a>
                      <span className="block text-sm font-normal text-muted">{new Date(m.createdAt).toLocaleDateString()}</span>
                    </th>
                    <td className="whitespace-pre-wrap break-words">{m.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </main>
  );
}
