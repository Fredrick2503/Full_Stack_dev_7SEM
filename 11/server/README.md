# Experiment 11 - Server (Express.js REST API)

## Aim
Create a REST API server using Express.js with CORS enabled for frontend communication.

## Prerequisites
- Node.js (v18+)
- npm

## Setup Instructions

### Step 1: Navigate to server directory
```bash
cd 11/server
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the server directory:
```env
PORT=5000
```

### Step 4: Run the Server
```bash
node index.js
```
Or for development with auto-reload:
```bash
npx nodemon index.js
```

### Step 5: Verify
Server runs on `http://localhost:5000`

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /        | Health check |
| GET    | /api/data| Sample data endpoint |

## Project Structure
```
11/server/
├── index.js         # Main entry point
├── app.js           # Express app configuration
├── .env             # Environment variables
├── package.json
└── node_modules/
```

## Exam Notes
- **Main file**: `index.js` (requires `app.js`)
- **Port**: 5000 (configurable via .env)
- **CORS**: Enabled for cross-origin requests from Angular client (port 4200)
- **Module type**: CommonJS
- **Dependencies**: express, cors, dotenv
- **Pairs with**: `11/client` (Angular frontend)