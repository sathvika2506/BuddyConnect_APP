import express from 'express';
import cors from 'cors';
import pool from './config/db.js';

import userRoutes from './routes/user.js';
import blogRoutes from './routes/blog.js';
import followRoutes from './routes/follow.js';

const app = express();
app.use(cors());
app.use(express.json());

// test route
app.get('/', (req, res) => {
  res.send('BuddyConnect API Running 🚀');
});

// routes
app.use('/api/users', userRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/follow', followRoutes);

app.listen(5000, () => {
  console.log('Server started on port 5000');
});
