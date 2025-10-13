#!/bin/bash

# Nuclear option - kill ALL processes on ALL ports (use with caution!)

echo "⚠️  WARNING: This will kill ALL processes on ALL ports!"
echo "Press Ctrl+C to cancel, or Enter to continue..."
read

echo "🔥 Killing ALL processes..."

# Kill all node processes
pkill -f node

# Kill all npm processes
pkill -f npm

# Kill all processes on ports 3000-3010 (common dev ports)
for port in {3000..3010}; do
    lsof -ti:$port | xargs kill -9 2>/dev/null || true
done

# Kill all processes on ports 5000-5010 (common backend ports)
for port in {5000..5010}; do
    lsof -ti:$port | xargs kill -9 2>/dev/null || true
done

# Kill all processes on ports 8000-8010 (common backend ports)
for port in {8000..8010}; do
    lsof -ti:$port | xargs kill -9 2>/dev/null || true
done

echo "💀 All processes killed!"
echo "📋 Checking remaining processes..."
ps aux | grep -E "(node|npm)" | grep -v grep || echo "No Node.js processes found"
