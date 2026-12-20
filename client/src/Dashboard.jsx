import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from './api';
import { useAuth } from './AuthContext';
import Summary from './Summary';
import TransactionForm from './TransactionForm';
import Filters from './Filters';
import TransactionList from './TransactionList';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ type: '', category: '', from: '', to: '' });

  useEffect(() => {
    api('/transactions').then(setItems).catch((e) => toast.error(e.message)).finally(() => setLoading(false));
  }, []);

  async function add(payload) {
    try {
      const item = await api('/transactions', { method: 'POST', body: payload });
      setItems((list) => [item, ...list].sort((a, b) => b.date.localeCompare(a.date)));
      toast.success('Transaction added');
      return true;
    } catch (err) { toast.error(err.message); return false; }
  }

  async function remove(id) {
    try {
      await api(`/transactions/${id}`, { method: 'DELETE' });
      setItems((list) => list.filter((t) => t._id !== id));
      toast.success('Transaction deleted');
    } catch (err) { toast.error(err.message); }
  }

  const shown = items.filter((t) =>
    (!filter.type || t.type === filter.type) &&
    (!filter.category || t.category === filter.category) &&
    (!filter.from || t.date.slice(0, 10) >= filter.from) &&
    (!filter.to || t.date.slice(0, 10) <= filter.to));

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-teal-900">Hello, {user.name}</h1>
        <button onClick={logout} className="underline">Log out</button>
      </header>
      {loading ? <p className="mt-6">Loading your data…</p> : <Summary items={shown} />}
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <section>
          <h2 className="text-lg font-bold">Add transaction</h2>
          <TransactionForm onAdd={add} />
        </section>
        <section className="lg:col-span-2">
          <h2 className="text-lg font-bold">Recent transactions</h2>
          <Filters filter={filter} onChange={setFilter} />
          <TransactionList items={shown} total={items.length} loading={loading} onDelete={remove} />
        </section>
      </div>
    </main>
  );
}
