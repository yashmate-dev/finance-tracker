import Transaction from '../models/Transaction.js';

// Service: talks to the database, knows nothing about HTTP
export const list = (userId) =>
  Transaction.find({ user: userId }).sort({ date: -1, createdAt: -1 });

export const create = (userId, { type, category, amount, date, notes }) =>
  Transaction.create({ user: userId, type, category, amount, date, notes });

export const remove = (userId, id) =>
  Transaction.findOneAndDelete({ _id: id, user: userId });
