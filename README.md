# Project Tracker - Complete Application Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally or connection string in .env)
- npm or yarn

### Running the Application

#### Backend
```bash
cd server
npm install
npm run dev
# Runs on http://localhost:5000
```

#### Frontend
```bash
cd client
npm install
npm run dev
# Runs on http://localhost:5173
```

---

## 📋 Project Structure

```
projecttracker/
├── server/                          # Express.js Backend
│   ├── src/
│   │   ├── config/                 # Database & environment config
│   │   ├── controllers/            # Route handlers
│   │   ├── middleware/             # Auth & validation middleware
│   │   ├── models/                 # Mongoose schemas
│   │   ├── routes/                 # API routes
│   │   ├── services/               # Business logic
│   │   ├── types/                  # TypeScript types
│   │   ├── utils/                  # Utilities (JWT, etc.)
│   │   ├── validators/             # Zod schemas
│   │   └── index.ts                # Entry point
│   ├── package.json
│   └── tsconfig.json
│
├── client/                          # React Frontend
│   ├── src/
│   │   ├── components/             # React components
│   │   ├── context/                # AuthContext
│   │   ├── services/               # API client
│   │   ├── types/                  # TypeScript types
│   │   ├── App.tsx                 # Main app component
│   │   ├── main.tsx                # Entry point
│   │   └── index.css               # Global styles
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
└── README.md                         # This file
```

---

## 🔑 Key Features

### Authentication
- ✅ Email/Password Sign Up
- ✅ Secure Login
- ✅ JWT Token-based Sessions
- ✅ Logout with Session Clear
- ✅ Password Hashing with Bcrypt

### Project Management
- ✅ Create Projects
- ✅ View All Projects
- ✅ Edit Project Details
- ✅ Change Project Status (Active/Completed/On-Hold)
- ✅ Delete Projects
- ✅ Real-time Updates

### User Experience
- ✅ Responsive Design (Desktop, Tablet, Mobile)
- ✅ Beautiful UI with Gradient Styling
- ✅ Loading States
- ✅ Error Messages
- ✅ Form Validation
- ✅ Confirmation Dialogs

---

## 🔧 Technology Stack

### Backend
- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password Security**: Bcrypt
- **Validation**: Zod
- **CORS**: Enabled for frontend

### Frontend
- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **State Management**: React Context API
- **Styling**: CSS3 with Gradients
- **HTTP Client**: Fetch API

---

## 🔐 API Endpoints

### Authentication
```
POST   /api/auth/signup      - Register new user
POST   /api/auth/login       - Login user
GET    /api/auth/me          - Get current user (requires token)
```

### Projects
```
GET    /api/projects         - List user's projects
POST   /api/projects         - Create new project
GET    /api/projects/:id     - Get single project
PATCH  /api/projects/:id     - Update project
DELETE /api/projects/:id     - Delete project
```

### Authentication Header
```
Authorization: Bearer <jwt_token>
```

---

## 📊 Data Models

### User
```typescript
{
  _id: ObjectId,
  email: string (unique, required),
  password: string (hashed, required),
  name?: string,
  createdAt: Date,
  updatedAt: Date
}
```

### Project
```typescript
{
  _id: ObjectId,
  name: string (required),
  description?: string,
  status: "active" | "completed" | "on-hold",
  ownerId: ObjectId (references User),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🧪 Testing

### Quick Test
1. Run both servers
2. Go to `http://localhost:5173`
3. Sign up with email and password
4. Create a new project
5. Edit and delete projects
6. Logout and login again

### API Testing
Use curl or Postman:
```bash
# Sign up
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Create project
curl -X POST http://localhost:5000/api/projects \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"name":"My Project","description":"Description"}'
```

---

## 🚨 Environment Configuration

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/projecttracker
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

### Frontend
API endpoint is hardcoded to `http://localhost:5000/api`

---