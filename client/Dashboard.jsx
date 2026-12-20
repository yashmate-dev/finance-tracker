import { useEffect, useState } from 'react';
import { api } from './api';
import { useAuth } from './AuthContext';

const CATEGORIES = {
  expense: ['Food', 'Rent', 'Travel', 'Bills', 'Shopping', 'Health', 'Other'],
  income: ['Salary', 'Freelance', 'Gift', 'Other'],
};
const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
const day = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' });
const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
const input = 'w-full rounded-md border border-slate-300 bg-white px-3 py-2';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ type: 'expense', category: 'Food', amount: '', date: today(), notes: '' });
  const [filter, setFilter] = useState({ type: '', category: '', from: '', to: '' });

  useEffect(() => {
    api('/transactions').then(setItems).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const setF = (key) => (e) => setFilter({ ...filter, [key]: e.target.value });

  async function add(e) {
    e.preventDefault();
    setError(''); setBusy(true);
    try {
      const item = await api('/transactions', { method: 'POST', body: { ...form, amount: Number(form.amount) } });
      setItems((list) => [item, ...list].sort((a, b) => b.date.localeCompare(a.date)));
      setForm({ ...form, amount: '', notes: '' });
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  async function remove(id) {
    setError('');
    try {
      await api(`/transactions/${id}`, { method: 'DELETE' });
      setItems((list) => list.filter((t) => t._id !== id));
    } catch (err) { setError(err.message); }
  }

  const shown = items.filter((t) =>
    (!filter.type || t.type === filter.type) &&
    (!filter.category || t.category === filter.category) &&
    (!filter.from || t.date.slice(0, 10) >= filter.from) &&
    (!filter.to || t.date.slice(0, 10) <= filter.to));
  const allCategories = [...new Set(Object.values(CATEGORIES).flat())];

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-teal-900">Hello, {user.name}</h1>
        <button onClick={logout} className="underline">Log out</button>
      </header>

      <form onSubmit={add} className="mt-6 grid gap-3 sm:grid-cols-2">
        <select aria-label="Type" className={input} value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value, category: CATEGORIES[e.target.value][0] })}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <select aria-label="Category" className={input} value={form.category} onChange={set('category')}>
          {CATEGORIES[form.type].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input aria-label="Amount" required type="number" min="0.01" step="0.01" placeholder="Amount (₹)" className={input} value={form.amount} onChange={set('amount')} />
        <input aria-label="Date" required type="date" className={input} value={form.date} onChange={set('date')} />
        <input aria-label="Notes" placeholder="Notes (optional)" maxLength={200} className={`${input} sm:col-span-2`} value={form.notes} onChange={set('notes')} />
        <button disabled={busy} className="rounded-md bg-teal-800 py-2 text-white disabled:opacity-50 sm:col-span-2">
          {busy ? 'Adding…' : 'Add transaction'}
        </button>
      </form>
      {error && <p role="alert" className="mt-3 text-red-700">{error}</p>}

      <h2 className="mt-8 text-lg font-bold">Transactions</h2>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <select aria-label="Filter by type" className={input} value={filter.type} onChange={setF('type')}>
          <option value="">All types</option>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <select aria-label="Filter by category" className={input} value={filter.category} onChange={setF('category')}>
          <option value="">All categories</option>
          {allCategories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <label className="text-sm">From<input type="date" className={input} value={filter.from} onChange={setF('from')} /></label>
        <label className="text-sm">To<input type="date" className={input} value={filter.to} onChange={setF('to')} /></label>
      </div>

      {loading ? <p className="mt-4">Loading…</p> : shown.length === 0 ? (
        <p className="mt-4">{items.length ? 'Nothing matches these filters.' : 'Add your first transaction using the form.'}</p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-200">
          {shown.map((t) => (
            <li key={t._id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0 break-words">
                <p className="font-medium">{t.category}</p>
                <p className="text-sm text-slate-600">{day.format(new Date(t.date))} {t.notes}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className={t.type === 'income' ? 'text-green-700' : 'text-red-700'}>
                  {t.type === 'income' ? '+' : '−'}{money.format(t.amount)}
                </p>
                <button onClick={() => remove(t._id)} className="text-sm underline">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
