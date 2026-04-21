#!/bin/bash

echo "🚀 UPSC Answer Evaluator - Quick Setup"
echo "======================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Check if .env files exist
if [ ! -f "backend/.env" ]; then
    echo "⚠️  backend/.env not found. Creating from example..."
    cp backend/.env.example backend/.env
    echo "📝 Please edit backend/.env with your Supabase credentials"
fi

if [ ! -f "frontend/.env.local" ]; then
    echo "⚠️  frontend/.env.local not found. Creating from example..."
    cp frontend/.env.example frontend/.env.local
    echo "📝 Please edit frontend/.env.local with your Supabase credentials"
fi

echo ""
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

echo ""
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env with your Supabase credentials"
echo "2. Edit frontend/.env.local with your Supabase credentials"
echo "3. Run 'npm run dev' in the backend folder"
echo "4. Run 'npm run dev' in the frontend folder (in a new terminal)"
echo "5. Open http://localhost:3000 in your browser"
echo ""
echo "Need help? Check SETUP_GUIDE.md for detailed instructions."
