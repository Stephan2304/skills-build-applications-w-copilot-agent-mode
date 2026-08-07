import { Router } from 'express';
import Activity from '../models/activity.model';

const router = Router();

router.get('/', async (_req, res) => {
  const activities = await Activity.find().limit(50).lean();
  res.json({ data: activities });
});

router.post('/', async (req, res) => {
  const { userId, type, durationMinutes, caloriesBurned } = req.body;
  const activity = await Activity.create({ userId, type, durationMinutes, caloriesBurned });
  res.status(201).json({ data: activity });
});

export default router;
