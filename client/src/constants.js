export const CATEGORIES = {
  expense: ['Food', 'Rent', 'Travel', 'Bills', 'Shopping', 'Health', 'Other'],
  income: ['Salary', 'Freelance', 'Gift', 'Other'],
};
export const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
export const day = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' });
export const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
export const inputClass = 'w-full rounded-md border border-slate-300 bg-white px-3 py-2';
