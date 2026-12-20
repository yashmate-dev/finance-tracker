import { useState } from 'react';
import { money, day } from './constants';

const LIMIT = 8; // how many recent items to show at first

export default function TransactionList({ items, total, loading, onDelete }) {
  const [showAll, setShowAll] = useState(false);
  if (loading) return <p className="mt-4">Loading…</p>;
  if (items.length === 0)
    return <p className="mt-4">{total ? 'Nothing matches these filters.' : 'Add your first transaction using the form.'}</p>;
  const visible = showAll ? items : items.slice(0, LIMIT);
  return (
    <>
    <ul className="mt-4 divide-y divide-slate-200">
      {visible.map((t) => (
        <li key={t._id} className="flex items-center justify-between gap-3 py-3">
          <div className="min-w-0 break-words">
            <p className="font-medium">{t.category}</p>
            <p className="text-sm text-slate-600">{day.format(new Date(t.date))} {t.notes}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className={t.type === 'income' ? 'text-green-700' : 'text-red-700'}>
              {t.type === 'income' ? '+' : '−'}{money.format(t.amount)}
            </p>
            <button onClick={() => onDelete(t._id)} className="text-sm underline">Delete</button>
          </div>
        </li>
      ))}
    </ul>
    {items.length > LIMIT && (
      <button onClick={() => setShowAll(!showAll)} className="mt-3 text-sm underline">
        {showAll ? 'Show fewer' : `Show all (${items.length})`}
      </button>
    )}
    </>
  );
}
