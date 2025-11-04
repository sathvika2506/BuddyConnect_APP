import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// 📝 Get all blog posts
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        b.*,
        u.username,
        u.college,
        u.bio,
        (SELECT COUNT(*) FROM likes WHERE post_id = b.id) as like_count,
        (SELECT COUNT(*) FROM comments WHERE post_id = b.id) as comment_count
      FROM blog_posts b
      LEFT JOIN users u ON b.user_id = u.id
      ORDER BY b.created_at DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 📝 Get single blog post
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`
      SELECT 
        b.*,
        u.username,
        u.college,
        u.bio,
        (SELECT COUNT(*) FROM likes WHERE post_id = b.id) as like_count
      FROM blog_posts b
      LEFT JOIN users u ON b.user_id = u.id
      WHERE b.id = $1
    `, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 📝 Create new blog post
router.post('/', async (req, res) => {
  try {
    const { user_id, title, content, place_name, place_location, tags } = req.body;
    
    const result = await pool.query(`
      INSERT INTO blog_posts (user_id, title, content, place_name, place_location, tags) 
      VALUES ($1, $2, $3, $4, $5, $6) 
      RETURNING *
    `, [user_id, title, content, place_name, place_location, tags]);
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// ❤️ Like a blog post
router.post('/:id/like', async (req, res) => {
  try {
    const { id } = req.params;
    const { user_id } = req.body;
    
    // Check if already liked
    const existing = await pool.query(
      'SELECT * FROM likes WHERE post_id = $1 AND user_id = $2',
      [id, user_id]
    );
    
    if (existing.rows.length > 0) {
      // Unlike
      await pool.query(
        'DELETE FROM likes WHERE post_id = $1 AND user_id = $2',
        [id, user_id]
      );
      res.json({ liked: false });
    } else {
      // Like
      await pool.query(
        'INSERT INTO likes (post_id, user_id) VALUES ($1, $2)',
        [id, user_id]
      );
      res.json({ liked: true });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 💬 Get comments for a post
router.get('/:id/comments', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`
      SELECT 
        c.*,
        u.username
      FROM comments c
      LEFT JOIN users u ON c.user_id = u.id
      WHERE c.post_id = $1
      ORDER BY c.created_at DESC
    `, [id]);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 💬 Add comment
router.post('/:id/comments', async (req, res) => {
  try {
    const { id } = req.params;
    const { user_id, content } = req.body;
    
    const result = await pool.query(`
      INSERT INTO comments (post_id, user_id, content) 
      VALUES ($1, $2, $3) 
      RETURNING *
    `, [id, user_id, content]);
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

export default router;


