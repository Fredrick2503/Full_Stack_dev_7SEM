# Experiment 5 - Express.js with MongoDB

## Aim
Create a basic Express.js server with MongoDB connection using Mongoose.

## Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm

## Setup Instructions

### Step 1: Navigate to project directory
```bash
cd "exp 5"
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/exp5db
PORT=3000
```

### Step 4: Start MongoDB
Ensure MongoDB is running locally or use MongoDB Atlas connection string.

### Step 5: Run the Server
```bash
node app.js
```

### Step 6: Verify
Open browser and navigate to `http://localhost:3000`

## Project Structure
```
exp 5/
├── app.js           # Main entry point
├── package.json
├── .env             # Environment variables (create this)
└── node_modules/
```

## Exam Notes
- **Main file**: `app.js`
- **Database**: MongoDB with Mongoose ODM
- **Port**: 3000 (configurable via .env)
- **Dependencies**: express, mongoose, dotenv