@echo off
REM TripMate AI - Quick Start Script (Windows)

echo.
echo 🚀 TripMate AI Development Server
echo ==================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
  echo 📦 Installing dependencies...
  call npm install
  echo.
)

REM Check if .env.local exists
if not exist ".env.local" (
  echo ❌ Error: .env.local not found
  echo Please create .env.local with:
  echo   VITE_GEMINI_API_KEY=your_key
  echo   VITE_SUPABASE_URL=your_url
  echo   VITE_SUPABASE_ANON_KEY=your_key
  echo   GEMINI_API_KEY=your_key
  pause
  exit /b 1
)

echo ✅ Starting development stack...
echo.
echo 📱 Frontend: http://localhost:5173
echo 🔌 API Server: http://localhost:3001
echo.
echo Tip: Run 'npm run dev' to start both servers
echo      Run 'npm run dev:api' to start only API (port 3001)
echo      Run 'npm run dev:vite' to start only frontend (port 5173)
echo.

call npm run dev
