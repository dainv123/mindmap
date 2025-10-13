#!/bin/bash

echo "🚀 Testing Express params, query, and body..."

# Test the request
echo "📤 Sending request..."
curl -X POST 'http://localhost:3003/auth/sign-in/123?q=abc' \
  -H 'Content-Type: application/json' \
  -d '{"username": "test"}' \
  -w "\n\nStatus: %{http_code}\nTime: %{time_total}s\n"

echo ""
echo "✅ Test completed!"
echo ""
echo "📋 Expected results in server console:"
echo "   params: { id: '123' }"
echo "   query: { q: 'abc' }"
echo "   body: { username: 'test' }"
