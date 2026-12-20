import { CATEGORIES, inputClass } from './constants';

const allCategories = [...new Set(Object.values(CATEGORIES).flat())];

export default function Filters({ filter, onChange }) {
  const set = (key) => (e) => onChange({ ...filter, [key]: e.target.value });
  return (
    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
      <select aria-label="Filter by type" className={inputClass} value={filter.type} onChange={set('type')}>
        <option value="">All types</option>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
      <select aria-label="Filter by category" className={inputClass} value={filter.category} onChange={set('category')}>
        <option value="">All categories</option>
        {allCategories.map((c) => <option key={c}>{c}</option>)}
      </select>
      <label className="text-sm">From<input type="date" className={inputClass} value={filter.from} onChange={set('from')} /></label>
      <label className="text-sm">To<input type="date" className={inputClass} value={filter.to} onChange={set('to')} /></label>
    </div>
  );
}
