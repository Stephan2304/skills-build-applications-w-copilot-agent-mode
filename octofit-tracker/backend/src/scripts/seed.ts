import mongoose from 'mongoose';
import User from '../models/user.model';
import Team from '../models/team.model';
import Activity from '../models/activity.model';
import Workout from '../models/workout.model';
import LeaderboardEntry from '../models/leaderboard.model';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);
    console.log('Connected to octofit_db');

    await mongoose.connection.db.dropDatabase();
    console.log('Dropped existing database contents');

    const users = await User.create([
      { name: 'Adele Fit', email: 'adele@octofit.com', passwordHash: 'hashed-password-1', role: 'user' },
      { name: 'Ben Runner', email: 'ben@octofit.com', passwordHash: 'hashed-password-2', role: 'user' },
      { name: 'Coach Nina', email: 'nina@octofit.com', passwordHash: 'hashed-password-3', role: 'coach' },
      { name: 'Admin Lee', email: 'lee@octofit.com', passwordHash: 'hashed-password-4', role: 'admin' },
    ]);

    const teams = await Team.create([
      {
        name: 'Morning Warriors',
        description: 'Early birds who enjoy strength and conditioning.',
        owner: users[2]._id,
        memberIds: [users[0]._id, users[1]._id],
      },
      {
        name: 'Weekend Sprinters',
        description: 'High-intensity running and recovery team.',
        owner: users[3]._id,
        memberIds: [users[1]._id],
      },
    ]);

    const activities = await Activity.create([
      {
        userId: users[0]._id,
        type: 'Strength Training',
        durationMinutes: 45,
        caloriesBurned: 380,
      },
      {
        userId: users[1]._id,
        type: 'Trail Running',
        durationMinutes: 60,
        caloriesBurned: 520,
      },
      {
        userId: users[0]._id,
        type: 'Yoga Flow',
        durationMinutes: 30,
        caloriesBurned: 180,
      },
    ]);

    const workouts = await Workout.create([
      {
        title: 'Full Body Strength',
        description: 'A balanced workout focusing on core strength and stability.',
        difficulty: 'intermediate',
        durationMinutes: 40,
        recommendedFor: ['strength', 'endurance'],
      },
      {
        title: 'HIIT Sprint Session',
        description: 'High-intensity interval training for explosive cardio.',
        difficulty: 'advanced',
        durationMinutes: 25,
        recommendedFor: ['speed', 'cardio'],
      },
      {
        title: 'Recovery Stretch',
        description: 'Gentle mobility and flexibility work for recovery days.',
        difficulty: 'beginner',
        durationMinutes: 20,
        recommendedFor: ['recovery', 'mobility'],
      },
    ]);

    const leaderboardEntries = await LeaderboardEntry.create([
      { userId: users[1]._id, points: 1240, rank: 1 },
      { userId: users[0]._id, points: 980, rank: 2 },
      { userId: users[2]._id, points: 760, rank: 3 },
    ]);

    console.log('Seeded users:', users.length);
    console.log('Seeded teams:', teams.length);
    console.log('Seeded activities:', activities.length);
    console.log('Seeded workouts:', workouts.length);
    console.log('Seeded leaderboard entries:', leaderboardEntries.length);

    await mongoose.disconnect();
    console.log('Database seeding complete');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
