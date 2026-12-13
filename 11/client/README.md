# Experiment 11 - Client (Angular Frontend)

## Aim
Build an Angular 16 frontend application that consumes REST API from Experiment 11 Server.

## Prerequisites
- Node.js (v18+)
- Angular CLI (`npm install -g @angular/cli`)
- Experiment 11 Server running on port 5000
- npm

## Setup Instructions

### Step 1: Navigate to client directory
```bash
cd 11/client
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Configure API URL (if needed)
Update `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000/api'
};
```

### Step 4: Start Backend Server (in separate terminal)
```bash
cd ../server
node index.js
```

### Step 5: Run Development Server
```bash
ng serve
```
Or using npm script:
```bash
npm start
```

### Step 6: Access Application
Open browser and navigate to `http://localhost:4200/`

## Build for Production
```bash
ng build
```
Output directory: `dist/client/`

## Run Unit Tests
```bash
ng test
```

## Project Structure
```
11/client/
├── src/
│   ├── app/
│   │   ├── app.component.ts       # Root component
│   │   ├── app.component.html     # Root template
│   │   ├── app.component.css      # Root styles
│   │   ├── app.module.ts          # Root module
│   │   └── app-routing.module.ts  # Routing configuration
│   ├── environments/
│   │   ├── environment.ts         # Dev environment config
│   │   └── environment.prod.ts    # Prod environment config
│   ├── index.html                 # Main HTML file
│   ├── main.ts                    # Application bootstrap
│   └── styles.css                 # Global styles
├── angular.json                   # Angular CLI config
├── package.json
├── tsconfig.json                  # TypeScript config
└── node_modules/
```

## Exam Notes
- **Framework**: Angular 16.2.0
- **Language**: TypeScript
- **Port**: 4200 (default)
- **Backend**: Connects to `11/server` on port 5000
- **CORS**: Server configured to allow requests from localhost:4200
- **Key commands**:
  - `ng serve` - Start dev server
  - `ng build` - Production build
  - `ng test` - Run unit tests
- **Full Stack**: Run both server and client for complete application