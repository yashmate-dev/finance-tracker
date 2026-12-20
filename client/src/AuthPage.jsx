import { useState } from 'react';
import { Navigate } from 'react-router';
import { useAuth } from './AuthContext';

export default function AuthPage() {
  const { user, authenticate } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/" replace />;

  const isRegister = mode === 'register';
  async function submit(e) {
    e.preventDefault();
    setError(''); setBusy(true);
    try { await authenticate(mode, form); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  const field = (key, label, type) => (
    <label className="block text-sm font-medium">{label}
      <input required type={type} value={form[key]} minLength={key === 'password' ? 8 : undefined}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
    </label>
  );

  return (
    <main className="mx-auto max-w-sm px-4 py-16">
      <h1 className="text-3xl font-bold text-teal-900">{isRegister ? 'Create your account' : 'Log in'}</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {isRegister && field('name', 'Name', 'text')}
        {field('email', 'Email', 'email')}
        {field('password', 'Password', 'password')}
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button disabled={busy} className="w-full rounded-md bg-teal-800 py-2 text-white disabled:opacity-50">
          {busy ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}
        </button>
      </form>
      <button onClick={() => { setMode(isRegister ? 'login' : 'register'); setError(''); }} className="mt-4 text-sm underline">
        {isRegister ? 'I already have an account' : 'Create a new account'}
      </button>
    </main>
  );
}
