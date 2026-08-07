import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import './config/database';
import healthRouter from './routes/health';
import activityRouter from './routes/activity';
import userRouter from './routes/user';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 8000);

app.use(cors());
app.use(express.json());

app.use('/api/health', healthRouter);
app.use('/api/users', userRouter);
app.use('/api/activities', activityRouter);

app.listen(port, () => {
  console.log(`OctoFit Tracker API listening on port ${port}`);
});
