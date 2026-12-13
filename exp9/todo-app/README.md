# Experiment 9 - Todo App (React + Vite)

## Aim
Build a Todo List application using React 19 with Vite build tool.

## Prerequisites
- Node.js (v18+)
- npm

## Setup Instructions

### Step 1: Navigate to project directory
```bash
cd exp9/todo-app
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Run Development Server
```bash
npm run dev
```
Server starts at `http://localhost:5173/`

### Step 4: Access Application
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
exp9/todo-app/
├── src/
│   ├── main.jsx           # Application entry point
│   ├── App.jsx            # Root component
│   ├── App.css            # Component styles
│   ├── index.css          # Global styles
│   └── components/        # Todo components
├── public/                # Static assets
├── index.html             # Main HTML file
├── vite.config.js         # Vite configuration
├── eslint.config.js       # ESLint configuration
├── package.json
└── node_modules/
```

## Exam Notes
- **Framework**: React 19.3.1
- **Build Tool**: Vite 8.3.6
- **Language**: JavaScript (JSX)
- **Port**: 5173 (default Vite port)
- **Features**: Add, delete, mark complete todos
- **Linting**: ESLint with React hooks rules
- **Key commands**:
  - `npm run dev` - Start dev server
  - `npm run build` - Production build
  - `npm run preview` - Preview production build
  - `npm run lint` - Run ESLint