#!/bin/bash

echo "Testing curl command..."

# Test the curl command
curl -X POST 'http://localhost:3003/auth/sign-in/123?q=abc' \
  -H 'Content-Type: application/json' \
  -d '{"username": "test"}' \
  -v

echo ""
echo "Test completed!"
