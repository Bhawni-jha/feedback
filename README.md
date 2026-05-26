# 📝 Feedback Tracker API

A full-stack feedback management system built with Node.js, Express, and MongoDB. Users can register, authenticate, and submit feedback about features, bugs, and improvements.

## ✨ Features

- ✅ User registration and authentication with JWT
- ✅ Password hashing with bcrypt
- ✅ CRUD operations for feedback
- ✅ User-specific feedback tracking
- ✅ Request logging with Morgan
- ✅ Comprehensive error handling
- ✅ Input validation middleware
- ✅ CORS enabled
- ✅ MongoDB persistence

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Atlas)
- **Authentication:** JWT (JSON Web Tokens)
- **Password Security:** bcryptjs
- **Middleware:** Morgan (logging), CORS
- **Development:** Nodemon

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd feedback-tracker
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your credentials:
# - MongoDB connection string
# - JWT secret key
# - Port (default: 8000)
```

### 4. Start the Server
```bash
# Production
npm start

# Development (with auto-reload)
npm run dev
```

Expected output:
```
[STARTUP] Loading auth routes...
[STARTUP] Auth routes loaded, mounting...
[STARTUP] Loading feedback routes...
[STARTUP] Feedback routes loaded, mounting...
Server running on port 8000
MongoDB Connected
```

## 📚 API Documentation

### Base URL
```
http://localhost:8000
```

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 201 Created
{
  "success": true,
  "message": "User registered successfully",
  "data": { user object }
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 200 OK
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Feedback Endpoints (All require JWT token)

#### Create Feedback
```
POST /api/feedback
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "Login button broken",
  "message": "The login button doesn't respond on the dashboard",
  "category": "Bug",
  "rating": 2
}

Response: 201 Created
```

#### Get All Feedback
```
GET /api/feedback
Authorization: Bearer YOUR_JWT_TOKEN

Response: 200 OK
{
  "success": true,
  "count": 5,
  "data": [ feedback items ]
}
```

#### Get Specific Feedback
```
GET /api/feedback/:id
Authorization: Bearer YOUR_JWT_TOKEN

Response: 200 OK
```

#### Update Feedback
```
PUT /api/feedback/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "Updated title",
  "message": "Updated message",
  "category": "Feature",
  "rating": 4
}

Response: 200 OK
```

#### Delete Feedback
```
DELETE /api/feedback/:id
Authorization: Bearer YOUR_JWT_TOKEN

Response: 200 OK
```

## 📊 Feedback Categories

Valid categories for feedback:
- `Bug` - Report a bug
- `Feature` - Request a new feature
- `Improvement` - Suggest an improvement

## ⭐ Rating Scale

Rating should be a number between 1-5:
- 1 = Terrible/Very Poor
- 2 = Poor
- 3 = Average/Okay
- 4 = Good
- 5 = Excellent

## 📁 Project Structure

```
feedback-tracker/
├── config/
│   └── db.js                      # MongoDB connection setup
├── controllers/
│   ├── authController.js          # Authentication logic
│   └── feedbackController.js      # Feedback CRUD logic
├── middleware/
│   ├── authMiddleware.js          # JWT verification
│   ├── errorHandler.js            # Error handling
│   ├── logger.js                  # Request logging
│   └── validateFeedback.js        # Input validation
├── models/
│   ├── User.js                    # User schema
│   └── Feedback.js                # Feedback schema
├── routes/
│   ├── authRoutes.js              # Auth endpoints
│   └── feedbackRoutes.js          # Feedback endpoints
├── server.js                      # Express app entry point
├── package.json                   # Dependencies
├── .env.example                   # Environment variables template
├── .gitignore                     # Git ignore rules
└── README.md                      # This file
```

## 🔐 Security Features

- ✅ JWT token-based authentication (24-hour expiration)
- ✅ Password hashing with bcryptjs (10 salt rounds)
- ✅ CORS protection
- ✅ Environment variables for sensitive data
- ✅ Input validation
- ✅ Error handling without exposing internals

## 🧪 Testing with Postman

1. Import the Postman collection: `Feedback_Tracker_API.postman_collection.json`
2. All endpoints are pre-configured
3. Use the provided test examples
4. Update Bearer tokens as needed

## 📝 Example Workflow

```bash
# 1. Register a user
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com","password":"pass123"}'

# 2. Login and get token
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"pass123"}'

# 3. Use token to create feedback (replace TOKEN with actual token)
curl -X POST http://localhost:8000/api/feedback \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"title":"Great app","message":"Love the UI","category":"Improvement","rating":5}'

# 4. Get all feedback
curl -X GET http://localhost:8000/api/feedback \
  -H "Authorization: Bearer TOKEN"
```

## 🐛 Troubleshooting

### Server won't start
- Check if port 8000 is already in use
- Verify MongoDB connection string in .env
- Ensure all dependencies are installed: `npm install`

### 401 Unauthorized errors
- Make sure you have a valid JWT token
- Token format must be: `Authorization: Bearer YOUR_TOKEN`
- Token expires after 24 hours

### MongoDB connection failed
- Check your MONGO_URI in .env
- Verify MongoDB Atlas is online
- Check IP whitelist in MongoDB security settings

### Routes returning 404
- Ensure server is running on correct port
- Check that routes/ folder has both JS files
- Look for [STARTUP] messages in logs

## 📖 Documentation Files

- **QUICK_START.md** - Fast reference for curl commands
- **API_TESTING_GUIDE.md** - Detailed API documentation
- **TEST_RESULTS.md** - Complete test results
- **INDEX.md** - Documentation index

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open a Pull Request

## ⚠️ Important Notes

- **Never commit .env file** - Use .env.example as a template
- **Keep JWT_SECRET secure** - Change the default value
- **Use strong passwords** - Passwords are hashed with bcryptjs
- **Update dependencies regularly** - Keep security patches current

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👤 Author

Created with ❤️ for feedback management

## 📞 Support

For issues or questions, please create an issue or contact the development team.

---

**Last Updated:** May 26, 2026
**Status:** ✅ Production Ready
