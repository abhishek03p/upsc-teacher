@echo off
REM UPSC Answer Evaluator - Development Environment Setup

echo 🚀 UPSC Answer Evaluator - Development Setup
echo ============================================
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed
    echo Please install Node.js 16+ from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do echo ✅ %%i

where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is not installed
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm -v') do echo ✅ npm %%i
echo.

REM Setup Backend
echo 🔧 Setting up Backend...
cd backend

if not exist ".env" (
    echo Creating .env from template...
    copy .env.example .env
    echo ⚠️  Please edit backend\.env with your Supabase credentials
)

echo Installing dependencies...
call npm install

echo ✅ Backend setup complete
cd ..
echo.

REM Setup Frontend
echo 🎨 Setting up Frontend...
cd frontend

if not exist ".env.local" (
    echo Creating .env.local from template...
    copy .env.example .env.local
    echo ⚠️  Please edit frontend\.env.local with your Supabase credentials
)

echo Installing dependencies...
call npm install

echo ✅ Frontend setup complete
cd ..
echo.

REM Summary
echo ============================================
echo ✅ Setup Complete!
echo ============================================
echo.
echo Configuration:
echo    Backend:  backend\.env
echo    Frontend: frontend\.env.local
echo.
echo To start development:
echo.
echo    Terminal 1 (Backend):
echo    cd backend ^&^& npm run dev
echo.
echo    Terminal 2 (Frontend):
echo    cd frontend ^&^& npm run dev
echo.
echo Then open: http://localhost:3000
echo.
echo Need help? Check SETUP_GUIDE.md
echo.
pause
