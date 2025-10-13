#!/bin/bash

echo "🚀 Testing middleware override..."

echo "📤 Testing health endpoint..."
curl -s http://localhost:3003/health
echo ""

echo "📤 Testing sign-in endpoint..."
curl -s -X POST 'http://localhost:3003/auth/sign-in/123?q=abc' \
  -H 'Content-Type: application/json' \
  -d '{"username": "test"}'
echo ""

echo "✅ Test completed!"
echo ""
echo "Expected results:"
echo "- Health: {\"a\":1}"
echo "- Sign-in: {\"a\":1}"
echo "- Server console should show: '=== REQUEST DEBUG === 222'"
