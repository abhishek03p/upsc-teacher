@echo off
echo 🚀 UPSC Answer Evaluator - Quick Setup
echo ======================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js 16+ first.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✅ Node.js version: %NODE_VERSION%
echo.

REM Check if .env files exist
if not exist "backend\.env" (
    echo ⚠️  backend\.env not found. Creating from example...
    copy backend\.env.example backend\.env
    echo 📝 Please edit backend\.env with your Supabase credentials
)

if not exist "frontend\.env.local" (
    echo ⚠️  frontend\.env.local not found. Creating from example...
    copy frontend\.env.example frontend\.env.local
    echo 📝 Please edit frontend\.env.local with your Supabase credentials
)

echo.
echo 📦 Installing backend dependencies...
cd backend
call npm install
cd ..

echo.
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
cd ..

echo.
echo ✅ Setup complete!
echo.
echo Next steps:
echo 1. Edit backend\.env with your Supabase credentials
echo 2. Edit frontend\.env.local with your Supabase credentials
echo 3. Run 'npm run dev' in the backend folder
echo 4. Run 'npm run dev' in the frontend folder (in a new terminal)
echo 5. Open http://localhost:3000 in your browser
echo.
echo Need help? Check SETUP_GUIDE.md for detailed instructions.
echo.
pause
