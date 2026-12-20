import { useState } from 'react';
import { CATEGORIES, today, inputClass } from './constants';

export default function TransactionForm({ onAdd }) {
  const [form, setForm] = useState({ type: 'expense', category: 'Food', amount: '', date: today(), notes: '' });
  const [busy, setBusy] = useState(false);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const ok = await onAdd({ ...form, amount: Number(form.amount) });
    setBusy(false);
    if (ok) setForm({ ...form, amount: '', notes: '' });
  }

  return (
    <form onSubmit={submit} className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
      <select aria-label="Type" className={inputClass} value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value, category: CATEGORIES[e.target.value][0] })}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
      <select aria-label="Category" className={inputClass} value={form.category} onChange={set('category')}>
        {CATEGORIES[form.type].map((c) => <option key={c}>{c}</option>)}
      </select>
      <input aria-label="Amount" required type="number" min="0.01" step="0.01" placeholder="Amount (₹)" className={inputClass} value={form.amount} onChange={set('amount')} />
      <input aria-label="Date" required type="date" className={inputClass} value={form.date} onChange={set('date')} />
      <input aria-label="Notes" placeholder="Notes (optional)" maxLength={200} className={`${inputClass} sm:col-span-2 lg:col-span-1`} value={form.notes} onChange={set('notes')} />
      <button disabled={busy} className="rounded-md bg-teal-800 py-2 text-white disabled:opacity-50 sm:col-span-2 lg:col-span-1">
        {busy ? 'Adding…' : 'Add transaction'}
      </button>
    </form>
  );
}
