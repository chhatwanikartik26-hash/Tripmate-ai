#!/bin/bash
# TripMate AI - Quick Start Script

echo "🚀 TripMate AI Development Server"
echo "=================================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
  echo "📦 Installing dependencies..."
  npm install
  echo ""
fi

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
  echo "❌ Error: .env.local not found"
  echo "Please create .env.local with:"
  echo "  VITE_GEMINI_API_KEY=your_key"
  echo "  VITE_SUPABASE_URL=your_url"
  echo "  VITE_SUPABASE_ANON_KEY=your_key"
  echo "  GEMINI_API_KEY=your_key"
  exit 1
fi

echo "✅ Starting development stack..."
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "🔌 API: http://localhost:3001"
echo ""

# Start both servers
node dev-server.js &
API_PID=$!

sleep 2

npm run dev:vite

# Cleanup
kill $API_PID 2>/dev/null
