# Experiment 6 - Express.js with MongoDB (CommonJS)

## Aim
Create an Express.js server with MongoDB connection using Mongoose in CommonJS module format.

## Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm

## Setup Instructions

### Step 1: Navigate to project directory
```bash
cd "exp 6"
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/exp6db
PORT=3000
```

### Step 4: Start MongoDB
Ensure MongoDB is running locally or use MongoDB Atlas connection string.

### Step 5: Run the Server
```bash
node index.js
```

### Step 6: Verify
Open browser and navigate to `http://localhost:3000`

## Project Structure
```
exp 6/
├── index.js         # Main entry point (CommonJS)
├── package.json
├── .env             # Environment variables (create this)
└── node_modules/
```

## Exam Notes
- **Main file**: `index.js`
- **Module type**: CommonJS (`"type": "commonjs"` in package.json)
- **Database**: MongoDB with Mongoose ODM
- **Port**: 3000 (configurable via .env)
- **Dependencies**: express, mongoose, dotenv
- **Difference from Exp 5**: Uses `index.js` as entry point and explicit CommonJS module type