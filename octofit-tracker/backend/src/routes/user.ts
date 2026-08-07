import { Router } from 'express';
import User from '../models/user.model';

const router = Router();

router.get('/', async (_req, res) => {
  const users = await User.find().limit(50).lean();
  res.json({ data: users });
});

router.post('/', async (req, res) => {
  const { name, email, passwordHash, role } = req.body;
  const user = await User.create({ name, email, passwordHash, role });
  res.status(201).json({ data: user });
});

export default router;
