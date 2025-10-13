#!/bin/bash

# Script to kill all Node.js processes and common development ports

echo "🔍 Finding and killing Node.js processes..."

# Kill all node processes
pkill -f node

# Kill specific common development ports
echo "🔍 Killing processes on common development ports..."

# Kill port 3000 (React default)
lsof -ti:3000 | xargs kill -9 2>/dev/null || echo "Port 3000: No process found"

# Kill port 3001 (React alternative)
lsof -ti:3001 | xargs kill -9 2>/dev/null || echo "Port 3001: No process found"

# Kill port 3003 (Your current backend)
lsof -ti:3003 | xargs kill -9 2>/dev/null || echo "Port 3003: No process found"

# Kill port 5000 (Common backend port)
lsof -ti:5000 | xargs kill -9 2>/dev/null || echo "Port 5000: No process found"

# Kill port 8000 (Common backend port)
lsof -ti:8000 | xargs kill -9 2>/dev/null || echo "Port 8000: No process found"

# Kill port 8080 (Common backend port)
lsof -ti:8080 | xargs kill -9 2>/dev/null || echo "Port 8080: No process found"

# Kill any remaining node processes
pkill -f "npm run"
pkill -f "npm start"
pkill -f "npm run dev"

echo "✅ All processes killed!"
echo "📋 Remaining processes on common ports:"
lsof -i:3000,3001,3003,5000,8000,8080 2>/dev/null || echo "No processes found on common ports"
