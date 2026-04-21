# Development Scripts

## Quick Start

### Linux/Mac
```bash
chmod +x setup.sh
./setup.sh
```

### Windows
```cmd
setup.bat
```

## Manual Setup

### Terminal 1 - Backend
```bash
cd backend
npm install
npm run dev
# Server runs on http://localhost:5000
```

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:3000
```

## Production Build

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm start
```

## Environment Setup

### Create backend/.env
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Create frontend/.env.local
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Available Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Debugging

### Enable verbose logging
```bash
# Backend
DEBUG=* npm run dev

# Frontend
npm run dev -- --debug
```

### Check Supabase connection
```bash
curl http://localhost:5000/api/health
```

### View frontend console
Open http://localhost:3000 → Open DevTools (F12) → Console tab
