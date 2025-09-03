#!/bin/bash

# Multi-Agent Scene Writer Startup Script

echo "🎬 Starting Multi-Agent Scene Writer..."
echo "=================================="

# Check if .env file exists
if [ ! -f "backend/.env" ]; then
    echo "⚠️  Warning: backend/.env file not found!"
    echo "Please copy backend/env.example to backend/.env and configure your settings."
    echo ""
fi

# Start backend
echo "🚀 Starting backend server..."
cd backend
npm install
npm run build
npm run dev &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start frontend
echo "🎨 Starting frontend development server..."
cd ../frontend
npm install
npm start &
FRONTEND_PID=$!

echo ""
echo "✅ Multi-Agent Scene Writer is starting up!"
echo "📝 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop both servers"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Shutting down Multi-Agent Scene Writer..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "✅ Shutdown complete"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for both processes
wait
