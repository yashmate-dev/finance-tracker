import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import requireAuth from '../middleware/requireAuth.js';

const router = Router();
const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email });
const session = (u) => ({
  token: jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' }),
  user: publicUser(u),
});

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (![name, email, password].every((v) => typeof v === 'string' && v.trim()))
    return res.status(400).json({ message: 'Fill in all fields' });
  if (password.length < 8)
    return res.status(400).json({ message: 'Password needs at least 8 characters' });
  if (await User.findOne({ email: email.trim().toLowerCase() }))
    return res.status(409).json({ message: 'That email is already registered' });

  const passwordHash = await bcrypt.hash(password, 10); // never store the real password
  const user = await User.create({ name, email, passwordHash });
  res.status(201).json(session(user));
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string')
    return res.status(400).json({ message: 'Enter your email and password' });
  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.passwordHash)))
    return res.status(401).json({ message: 'Wrong email or password' });
  res.json(session(user));
});

router.get('/me', requireAuth, async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(401).json({ message: 'Account not found' });
  res.json({ user: publicUser(user) });
});

export default router;
