import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// 👥 Follow a user
router.post('/:followingId', async (req, res) => {
  try {
    const { followingId } = req.params;
    const { followerId } = req.body;
    
    // Don't allow self-follow
    if (followerId === followingId) {
      return res.status(400).json({ error: 'Cannot follow yourself' });
    }
    
    // Check if already following
    const existing = await pool.query(
      'SELECT * FROM follows WHERE follower_id = $1 AND following_id = $2',
      [followerId, followingId]
    );
    
    if (existing.rows.length > 0) {
      return res.status(400).json({ error: 'Already following this user' });
    }
    
    // Create follow
    const result = await pool.query(`
      INSERT INTO follows (follower_id, following_id) 
      VALUES ($1, $2) 
      RETURNING *
    `, [followerId, followingId]);
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 👥 Unfollow a user
router.delete('/:followingId', async (req, res) => {
  try {
    const { followingId } = req.params;
    const { followerId } = req.body;
    
    await pool.query(
      'DELETE FROM follows WHERE follower_id = $1 AND following_id = $2',
      [followerId, followingId]
    );
    
    res.json({ message: 'Unfollowed successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 👥 Get followers for a user
router.get('/followers/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const result = await pool.query(`
      SELECT 
        u.id,
        u.username,
        u.college,
        u.bio,
        u.interests,
        f.created_at as followed_at
      FROM follows f
      LEFT JOIN users u ON f.follower_id = u.id
      WHERE f.following_id = $1
      ORDER BY f.created_at DESC
    `, [userId]);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 👥 Get following for a user
router.get('/following/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const result = await pool.query(`
      SELECT 
        u.id,
        u.username,
        u.college,
        u.bio,
        u.interests,
        f.created_at as followed_at
      FROM follows f
      LEFT JOIN users u ON f.following_id = u.id
      WHERE f.follower_id = $1
      ORDER BY f.created_at DESC
    `, [userId]);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 👥 Check if following
router.get('/check/:followingId/:followerId', async (req, res) => {
  try {
    const { followingId, followerId } = req.params;
    const result = await pool.query(
      'SELECT * FROM follows WHERE follower_id = $1 AND following_id = $2',
      [followerId, followingId]
    );
    res.json({ isFollowing: result.rows.length > 0 });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

export default router;


