import dns from 'node:dns';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import auth from './routes/auth.js';
import transactions from './routes/transactions.js';

dns.setServers(['8.8.8.8', '1.1.1.1']); // fixes the Atlas DNS lookup on your network

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use('/api/auth', auth);
app.use('/api/transactions', transactions);

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError')
    return res.status(400).json({ message: 'Check the values you entered' });
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

await mongoose.connect(process.env.MONGO_URI);
app.listen(process.env.PORT || 5000, () => console.log('API running'));
