import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// 🧪 TEST: Get all users
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// ➕ TEST: Add a new user
router.post('/', async (req, res) => {
  try {
    const { username, email, college, bio, interests } = req.body;
    const newUser = await pool.query(
      'INSERT INTO users (username, email, college, bio, interests) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [username, email, college, bio, interests]
    );
    res.json(newUser.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

export default router;

