#!/bin/bash

# BidSutra Frontend-Backend Integration Test Script

echo "🔍 Testing BidSutra Frontend-Backend Integration..."
echo ""

# Check if backend is running
echo "1. Testing Backend API endpoints..."
BACKEND_URL="http://localhost:8080/api"

echo -n "   - Categories endpoint: "
if curl -s "$BACKEND_URL/categories" > /dev/null 2>&1; then
    echo "✅ Working"
else
    echo "❌ Not available"
fi

echo -n "   - Featured vehicles endpoint: "
if curl -s "$BACKEND_URL/vehicles/featured" > /dev/null 2>&1; then
    echo "✅ Working"
else
    echo "❌ Not available"
fi

echo -n "   - Auctions endpoint: "
if curl -s "$BACKEND_URL/auctions" > /dev/null 2>&1; then
    echo "✅ Working"
else
    echo "❌ Not available"
fi

echo -n "   - Testimonials endpoint: "
if curl -s "$BACKEND_URL/testimonials" > /dev/null 2>&1; then
    echo "✅ Working"
else
    echo "❌ Not available"
fi

echo ""

# Check if frontend is running
echo "2. Testing Frontend..."
FRONTEND_URL="http://localhost:5173"

echo -n "   - Frontend server: "
if curl -s "$FRONTEND_URL" > /dev/null 2>&1; then
    echo "✅ Running"
else
    echo "❌ Not running"
fi

echo ""

# Test sample API data
echo "3. Sample API Data:"
echo ""

echo "📋 Categories (from backend):"
curl -s "$BACKEND_URL/categories" 2>/dev/null | jq -r '.[] | "   - \(.name)"' 2>/dev/null || echo "   Backend not available - will use fallback data"

echo ""
echo "🚗 Featured Vehicles (from backend):"
curl -s "$BACKEND_URL/vehicles/featured" 2>/dev/null | jq -r '.[] | "   - \(.name): \(.price)"' 2>/dev/null || echo "   Backend not available - will use fallback data"

echo ""
echo "🎯 Integration Status:"
if curl -s "$BACKEND_URL/categories" > /dev/null 2>&1 && curl -s "$FRONTEND_URL" > /dev/null 2>&1; then
    echo "   ✅ Full integration working - Frontend connected to Backend"
elif curl -s "$FRONTEND_URL" > /dev/null 2>&1; then
    echo "   ⚠️  Frontend only - Using fallback data (Backend offline)"
else
    echo "   ❌ Neither frontend nor backend running"
fi

echo ""
echo "🚀 To start the services:"
echo "   Backend:  cd bidsutra-backend && ./start-server.sh"
echo "   Frontend: npm run dev"
echo ""
echo "🌐 URLs:"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:8080/api"
echo "   H2 Console: http://localhost:8080/h2-console"
