#!/bin/bash

# UPSC Answer Evaluator - Development Environment Setup
# This script sets up the entire development environment

set -e  # Exit on error

echo "🚀 UPSC Answer Evaluator - Development Setup"
echo "============================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js installation
echo "📋 Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    echo "Please install Node.js 16+ from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✅ Node.js $(node -v)${NC}"

if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed${NC}"
    exit 1
fi

echo -e "${GREEN}✅ npm $(npm -v)${NC}"
echo ""

# Setup Backend
echo "🔧 Setting up Backend..."
cd backend

if [ ! -f ".env" ]; then
    echo "Creating .env from template..."
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Please edit backend/.env with your Supabase credentials${NC}"
fi

echo "Installing dependencies..."
npm install

echo -e "${GREEN}✅ Backend setup complete${NC}"
cd ..
echo ""

# Setup Frontend
echo "🎨 Setting up Frontend..."
cd frontend

if [ ! -f ".env.local" ]; then
    echo "Creating .env.local from template..."
    cp .env.example .env.local
    echo -e "${YELLOW}⚠️  Please edit frontend/.env.local with your Supabase credentials${NC}"
fi

echo "Installing dependencies..."
npm install

echo -e "${GREEN}✅ Frontend setup complete${NC}"
cd ..
echo ""

# Summary
echo "============================================="
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo "============================================="
echo ""
echo "📝 Configuration:"
echo "   Backend:  backend/.env"
echo "   Frontend: frontend/.env.local"
echo ""
echo "🚀 To start development:"
echo ""
echo "   Terminal 1 (Backend):"
echo "   $ cd backend && npm run dev"
echo ""
echo "   Terminal 2 (Frontend):"
echo "   $ cd frontend && npm run dev"
echo ""
echo "🌐 Then open: http://localhost:3000"
echo ""
echo "📖 Need help? Check SETUP_GUIDE.md"
echo ""
