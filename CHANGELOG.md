# Changelog - New Features Added

## Major Features Added

### ✅ Authentication System
- User registration with username, email, password, college, bio, and interests
- Secure login with bcrypt password hashing
- Session management via localStorage
- Protected routes (dashboard, create post)

### ✅ Blog Post System
- Create blog posts with title, content, location, and tags
- View all blog posts in a feed
- Like/unlike functionality
- Display post author, location, and tags
- Blog-specific UI with cards and metadata

### ✅ User Dashboard
- Personal profile display
- User information (username, college, bio, interests)
- Quick access to create new posts

### ✅ Enhanced Navigation
- Conditional navigation based on authentication status
- Login/Register buttons for guests
- Dashboard, Blog, and New Post buttons for logged-in users
- Logout functionality

### ✅ Backend API Routes
- `/api/auth/register` - User registration
- `/api/auth/login` - User authentication
- `/api/blog` - Get all posts
- `/api/blog/:id` - Get single post
- `/api/blog` (POST) - Create new post
- `/api/blog/:id/like` - Like/unlike posts
- `/api/blog/:id/comments` - Get/add comments
- `/api/follow/:followingId` - Follow/unfollow users
- `/api/follow/followers/:userId` - Get followers
- `/api/follow/following/:userId` - Get following list

### ✅ Database Schema
- `users` table with authentication fields
- `blog_posts` table with location and tags
- `follows` table for user relationships
- `likes` table for post engagement
- `comments` table for post discussions
- Proper indexes for performance

### ✅ Enhanced UI/UX
- Blog post cards with author avatars
- Like and comment buttons with counts
- User profile displays
- Responsive design maintained
- Dark mode support for all new features

## Files Modified

### Backend
- `server.js` - Added all new route imports
- `routes/auth.js` - Created authentication routes
- `routes/blog.js` - Created blog post routes
- `routes/follow.js` - Created follow/unfollow routes
- `routes/user.js` - Updated to use username instead of name
- `package.json` - Added bcrypt dependency

### Frontend
- `index.html` - Updated navigation with auth buttons and blog link
- `app.js` - Complete rewrite with authentication, blog, and dashboard
- `styles.css` - Added blog, avatar, and profile styles

### Database
- `database_schema.sql` - Complete database schema

### Documentation
- `README.md` - Comprehensive documentation
- `SETUP.md` - Quick setup guide
- `CHANGELOG.md` - This file

## How It Works

1. **User Flow**:
   - Visit site → Register/Login
   - Create profile with interests
   - Browse blog posts or create own posts
   - Like and engage with content
   - Follow other users (backend ready)

2. **Authentication Flow**:
   - Register with username, email, password
   - Password hashed with bcrypt
   - User stored in database
   - Session saved in localStorage
   - Navigation updates based on auth state

3. **Blog Flow**:
   - User creates post with details
   - Post saved to database
   - Displayed in blog feed
   - Others can like and comment

## Technical Stack

- **Backend**: Node.js, Express, PostgreSQL
- **Authentication**: bcrypt for password hashing
- **Frontend**: Vanilla JavaScript (SPA)
- **Storage**: PostgreSQL for data, localStorage for sessions
- **Styling**: CSS3 with dark mode support

## Future Enhancements

- Comment UI implementation
- Follow/unfollow UI
- User search and filtering
- Profile editing
- Image uploads
- Notifications
- Real-time updates with WebSockets
- Email verification
- Password reset functionality

## Breaking Changes

- Old users with "name" field need migration to "username"
- Frontend no longer uses localStorage for users (uses API)
- Requires database setup before running

## Migration Notes

If you have existing data:

```sql
-- Rename column if needed
ALTER TABLE users RENAME COLUMN name TO username;

-- Add password column if missing
ALTER TABLE users ADD COLUMN IF NOT EXISTS password VARCHAR(255);

-- Add bio column if missing
ALTER TABLE users ADD COLUMN IF NOT EXISTS bio TEXT;

-- Update existing users (they'll need to register)
```

## API Documentation

See `README.md` for complete API endpoint documentation.

---

**Created**: 2024
**Version**: 2.0.0
**Status**: Fully Functional


