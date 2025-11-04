# Quick Setup Guide

## Prerequisites Check

Make sure you have:
- ✅ Node.js installed (`node --version`)
- ✅ PostgreSQL installed and running
- ✅ Database credentials ready

## Step 1: Database Setup

1. Open PostgreSQL (pgAdmin or psql command line)

2. Create the database:
```sql
CREATE DATABASE "Buddy_Connect";
```

3. Run the schema:
```sql
-- Connect to Buddy_Connect database first, then run:
\i database_schema.sql
```

Or manually copy and paste the contents of `database_schema.sql` into your PostgreSQL client.

## Step 2: Configure Database Connection

Edit `config/db.js` and update these lines:

```javascript
const pool = new Pool({
  user: 'postgres',           // Your PostgreSQL username
  host: 'localhost',
  database: 'Buddy_Connect',
  password: 'Vistara@123',    // Your PostgreSQL password (UPDATE THIS!)
  port: 5432,
});
```

## Step 3: Install Dependencies

```bash
npm install
```

This will install:
- express
- cors
- pg (PostgreSQL)
- bcrypt (password hashing)
- dotenv

## Step 4: Start the Server

```bash
npm start
```

You should see:
```
Server started on port 5000
```

Test the API:
```bash
curl http://localhost:5000/
```

Should return: `BuddyConnect API Running 🚀`

## Step 5: Open the Frontend

You have several options:

### Option A: Open directly in browser
- Navigate to: `C:\Users\274951\Desktop\BuddyConnect_APP\frontend`
- Double-click `index.html`

### Option B: Use a local server
```bash
# Using Python (if installed)
cd frontend
python -m http.server 8000

# Using Node.js http-server
npx http-server frontend -p 8000

# Using PHP (if installed)
php -S localhost:8000 -t frontend
```

Then open `http://localhost:8000` in your browser.

## Step 6: Test the Application

1. **Register a new user**:
   - Click "Register" in navigation
   - Fill in the form
   - Submit

2. **Create a blog post**:
   - Login
   - Click "New Post" or "Create Post"
   - Fill in title, content, location, and tags
   - Publish

3. **Explore**:
   - Browse the Blog page
   - View other users
   - Like posts

## Troubleshooting

### Database Connection Error
- Check PostgreSQL is running
- Verify database credentials in `config/db.js`
- Ensure database `Buddy_Connect` exists

### Port Already in Use
- Change port in `server.js` from 5000 to another port (e.g., 5001)
- Update `API_BASE` in `frontend/app.js` accordingly

### API Not Loading
- Ensure server is running (`npm start`)
- Check browser console for errors
- Verify CORS is enabled

### Users Not Showing
- Check database has users table
- Verify schema was run correctly
- Check server console for errors

## Next Steps

- Add more features (comments, images, notifications)
- Deploy to a cloud platform
- Add authentication middleware
- Implement real-time updates

Enjoy BuddyConnect! 🎉


