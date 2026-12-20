import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const COLORS = ['#0f766e', '#d97706', '#7c3aed', '#dc2626', '#2563eb', '#65a30d', '#64748b'];
const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

function StatCard({ label, value, color }) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-600">{label}</p>
      <p className={`text-xl font-bold ${color}`}>{money.format(value)}</p>
    </div>
  );
}

export default function Summary({ items }) {
  const totals = { income: 0, expense: 0 };
  const byCategory = {};
  const byMonth = {};
  for (const t of items) {
    totals[t.type] += t.amount;
    if (t.type === 'expense') byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    const month = t.date.slice(0, 7); // "2026-12"
    byMonth[month] ??= { month, income: 0, expense: 0 };
    byMonth[month][t.type] += t.amount;
  }
  const pie = Object.entries(byCategory).map(([name, value]) => ({ name, value }));
  const bars = Object.values(byMonth).sort((a, b) => a.month.localeCompare(b.month));

  return (
    <section className="mt-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Income" value={totals.income} color="text-green-700" />
        <StatCard label="Expenses" value={totals.expense} color="text-red-700" />
        <StatCard label="Balance" value={totals.income - totals.expense} color="text-teal-900" />
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <h2 className="font-bold">Expenses by category</h2>
          {pie.length === 0 ? <p className="mt-2 text-sm">No expenses to show.</p> : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={pie} dataKey="value" nameKey="name" outerRadius={80}>
                  {pie.map((d, i) => <Cell key={d.name} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v) => money.format(v)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <h2 className="font-bold">Monthly trend</h2>
          {bars.length === 0 ? <p className="mt-2 text-sm">No data to show.</p> : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={bars}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(v) => money.format(v)} />
                <Legend />
                <Bar dataKey="income" fill="#15803d" />
                <Bar dataKey="expense" fill="#b91c1c" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </section>
  );
}
