# Experiment 12 - Client (React + Vite Frontend)

## Aim
Build a React 19 frontend application using Vite that consumes REST API from Experiment 12 Server with MongoDB.

## Prerequisites
- Node.js (v18+)
- Experiment 12 Server running on port 5000 with MongoDB
- npm

## Setup Instructions

### Step 1: Navigate to client directory
```bash
cd 12/client
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Start Backend Server (in separate terminal)
```bash
cd ../server
node index.js
```

### Step 4: Run Development Server
```bash
npm run dev
```
Server starts at `http://localhost:5173/`

### Step 5: Access Application
Open browser and navigate to `http://localhost:5173/`

Hot Module Replacement (HMR) enabled for instant updates.

## Build for Production
```bash
npm run build
```
Output directory: `dist/`

## Preview Production Build
```bash
npm run preview
```

## Run Linter
```bash
npm run lint
```

## Project Structure
```
12/client/
├── src/
│   ├── main.jsx           # Application entry point
│   ├── App.jsx            # Root component with API calls
│   ├── App.css            # Component styles
│   ├── index.css          # Global styles
│   └── components/        # React components for CRUD
├── public/                # Static assets
├── index.html             # Main HTML file
├── vite.config.js         # Vite configuration
├── eslint.config.js       # ESLint configuration
├── package.json
└── node_modules/
```

## Exam Notes
- **Framework**: React 19.3.1
- **Build Tool**: Vite 8.4.0
- **Language**: JavaScript (JSX)
- **Port**: 5173 (default Vite port)
- **Backend**: Connects to `12/server` on port 5000 (MongoDB)
- **API Base URL**: `http://localhost:5000/api`
- **Features**: Full CRUD operations with MongoDB backend
- **CORS**: Server configured to allow requests from localhost:5173
- **DevTools**: Vite devtools enabled
- **Key commands**:
  - `npm run dev` - Start dev server
  - `npm run build` - Production build
  - `npm run preview` - Preview production build
  - `npm run lint` - Run ESLint
- **Full Stack**: Run both server and client for complete MERN-like application