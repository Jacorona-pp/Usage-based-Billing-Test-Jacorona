#!/bin/bash

echo "🏠 Local PayPal Webhook Testing Setup"
echo "====================================="

echo ""
echo "ℹ️  This project uses LOCAL webhook testing instead of ngrok."
echo "   No external tunnel services or unauthorized software needed!"
echo ""

# Check if server is available
echo "🔍 Checking if port 3000 is available..."
if lsof -Pi :3000 -sTCP:LISTEN -t > /dev/null 2>&1; then
    echo "⚠️  Port 3000 is already in use"
    echo "Running processes on port 3000:"
    lsof -Pi :3000 -sTCP:LISTEN
    echo ""
    echo "You can:"
    echo "1. Stop the process using port 3000"
    echo "2. Use a different port (update PORT in .env)"
    echo "3. Kill the process: kill -9 \$(lsof -Pi :3000 -sTCP:LISTEN -t)"
else
    echo "✅ Port 3000 is available"
fi

echo ""
echo "🚀 Getting Started with Local Webhook Testing:"
echo ""
echo "1. Start your server:"
echo "   npm start"
echo ""
echo "2. Test individual webhook events:"
echo "   node webhook-simulator.js created    # Subscription created"
echo "   node webhook-simulator.js activated  # Subscription activated"
echo "   node webhook-simulator.js failed     # Payment failed"
echo "   node webhook-simulator.js paid       # Invoice paid"
echo ""
echo "3. Test complete subscription flow:"
echo "   node webhook-simulator.js flow"
echo ""
echo "4. Interactive testing:"
echo "   ./test-webhooks.sh"
echo ""
echo "📚 Documentation:"
echo "   - README.md                 # Complete setup guide"  
echo "   - LOCAL-TESTING-GUIDE.md    # Local testing focused guide"
echo ""
echo "✅ Benefits:"
echo "   • No external dependencies"
echo "   • No security restrictions"
echo "   • Works completely offline"
echo "   • Company policy compliant"
echo "   • Instant webhook testing"
echo "" 