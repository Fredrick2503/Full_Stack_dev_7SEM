# Experiment 12 - Server (Express.js + MongoDB REST API)

## Aim
Create a full-stack REST API server using Express.js with MongoDB database using Mongoose ODM.

## Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm

## Setup Instructions

### Step 1: Navigate to server directory
```bash
cd 12/server
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the server directory:
```env
MONGODB_URI=mongodb://localhost:27017/exp12db
PORT=5000
```

### Step 4: Start MongoDB
Ensure MongoDB is running locally or use MongoDB Atlas connection string.

### Step 5: Run the Server
```bash
node index.js
```
Or for development with auto-reload:
```bash
npx nodemon index.js
```

### Step 6: Verify
Server runs on `http://localhost:5000`

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /        | Health check |
| GET    | /api/items | Get all items |
| POST   | /api/items | Create new item |
| GET    | /api/items/:id | Get item by ID |
| PUT    | /api/items/:id | Update item |
| DELETE | /api/items/:id | Delete item |

## Project Structure
```
12/server/
├── index.js         # Main entry point
├── app.js           # Express app with routes
├── .env             # Environment variables
├── package.json
└── node_modules/
```

## Exam Notes
- **Main file**: `index.js` (requires `app.js`)
- **Port**: 5000 (configurable via .env)
- **Database**: MongoDB with Mongoose
- **CORS**: Enabled for cross-origin requests from React client (port 5173)
- **Module type**: CommonJS
- **Dependencies**: express, cors, dotenv, mongoose
- **Pairs with**: `12/client` (React + Vite frontend)