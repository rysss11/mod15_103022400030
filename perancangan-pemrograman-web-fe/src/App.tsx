import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { API_URL, fetchBackendHello } from './lib/api';

function HomePage() {
  const [message, setMessage] = useState<string>('Menghubungi backend...');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBackendHello()
      .then((text) => {
        setMessage(text);
        setError(null);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Gagal menghubungi backend');
      });
  }, []);

  return (
    <main style={{ maxWidth: 640, margin: '3rem auto', fontFamily: 'sans-serif', padding: '0 1rem' }}>
      <h1>Perancangan Pemrograman Web</h1>
      <p>
        <strong>API URL:</strong> <code>{API_URL}</code>
      </p>
      <p>
        <strong>Status Backend:</strong>{' '}
        {error ? <span style={{ color: 'crimson' }}>{error}</span> : <span>{message}</span>}
      </p>
      <nav style={{ marginTop: '1.5rem' }}>
        <Link to="/login">Ke Halaman Login →</Link>
      </nav>
    </main>
  );
}

function LoginPage() {
  return (
    <main style={{ maxWidth: 420, margin: '3rem auto', fontFamily: 'sans-serif', padding: '0 1rem' }}>
      <h1>Login</h1>
      <p>Halaman ini menggunakan client-side routing React Router (<code>/login</code>).</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert('Form login siap dihubungkan ke backend.');
        }}
        style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}
      >
        <input type="email" placeholder="Email" required style={{ padding: '0.5rem' }} />
        <input type="password" placeholder="Password" required style={{ padding: '0.5rem' }} />
        <button type="submit" style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>
          Masuk
        </button>
      </form>
      <p style={{ marginTop: '1.5rem' }}>
        <Link to="/">← Kembali ke Beranda</Link>
      </p>
    </main>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
