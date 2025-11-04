# BuddyConnect - Student Social Network

BuddyConnect is a modern web application that connects students with similar interests. Share your travel experiences, follow other students, and discover exciting places through blog posts.

## Features

### 🚀 Core Features

- **Authentication System**
  - User registration with username, email, and password
  - Secure login with bcrypt password hashing
  - Session management with localStorage

- **Blog Posts**
  - Create and share travel experiences
  - Tag your posts with keywords
  - Add location information (place name & location)
  - Like posts
  - View all posts in a feed

- **User Profiles**
  - Dashboard with personal information
  - Display bio, college, and interests
  - Follow/unfollow other users (backend ready)

- **Modern UI**
  - Beautiful gradient design
  - Dark mode support
  - Responsive layout
  - Smooth animations

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn package manager

### Database Setup

1. Create a PostgreSQL database named `Buddy_Connect`:
```sql
CREATE DATABASE "Buddy_Connect";
```

2. Run the schema SQL file to create all tables:
```bash
psql -U postgres -d Buddy_Connect -f database_schema.sql
```

Or manually copy and run the SQL from `database_schema.sql` in your PostgreSQL client.

### Backend Setup

1. Install dependencies:
```bash
npm install
```

2. Update database credentials in `config/db.js`:
```javascript
const pool = new Pool({
  user: 'postgres',           // your PostgreSQL username
  host: 'localhost',
  database: 'Buddy_Connect',
  password: 'Vistara@123',    // your PostgreSQL password
  port: 5432,
});
```

3. Start the server:
```bash
npm start
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Open `frontend/index.html` in your web browser

Or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server frontend -p 8000

# Using PHP
php -S localhost:8000 -t frontend
```

2. Navigate to `http://localhost:8000`

## Project Structure

```
BuddyConnect_APP/
├── config/
│   └── db.js                 # Database configuration
├── controllers/
│   ├── userController.js
│   ├── postController.js
│   └── ...
├── models/
│   ├── userModel.js
│   ├── postModel.js
│   └── ...
├── routes/
│   ├── auth.js               # Authentication routes
│   ├── blog.js               # Blog post routes
│   ├── follow.js             # Follow/unfollow routes
│   ├── user.js               # User routes
│   └── ...
├── frontend/
│   ├── index.html            # Main HTML file
│   ├── app.js                # Frontend JavaScript
│   └── styles.css            # Styles with dark mode
├── database_schema.sql        # Database schema
├── server.js                  # Express server
├── package.json               # Dependencies
└── README.md                  # This file
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create user

### Blog Posts
- `GET /api/blog` - Get all blog posts
- `GET /api/blog/:id` - Get single post
- `POST /api/blog` - Create new post
- `POST /api/blog/:id/like` - Like/unlike post
- `GET /api/blog/:id/comments` - Get post comments
- `POST /api/blog/:id/comments` - Add comment

### Follow/Unfollow
- `POST /api/follow/:followingId` - Follow user
- `DELETE /api/follow/:followingId` - Unfollow user
- `GET /api/follow/followers/:userId` - Get user's followers
- `GET /api/follow/following/:userId` - Get users following
- `GET /api/follow/check/:followingId/:followerId` - Check if following

## Usage

1. **Register/Login**: Create an account or log in if you already have one
2. **Create Posts**: Share your travel experiences with title, content, location, and tags
3. **Browse Blog**: View all posts from other users
4. **Like Posts**: Show appreciation for posts you enjoy
5. **Follow Users**: Connect with other students (backend ready, UI coming soon)
6. **Dashboard**: View your profile and manage your account

## Technologies Used

- **Backend**: Node.js, Express.js, PostgreSQL, bcrypt
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Database**: PostgreSQL

## Dark Mode

Toggle between light and dark themes using the 🌙 button in the navigation bar.

## Future Enhancements

- Comment system UI
- Follow/unfollow UI
- User search
- Profile editing
- Image uploads
- Notifications
- Real-time updates

## License

ISC

## Contributing

Feel free to fork this project and submit pull requests for any improvements!


