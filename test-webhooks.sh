#!/bin/bash

echo "🧪 PayPal UBB Local Webhook Testing"
echo "===================================="
echo ""

# Check if server is running
if ! curl -s http://localhost:3000/test > /dev/null 2>&1; then
    echo "❌ Server is not running!"
    echo "🚀 Start your server first:"
    echo "   npm start"
    echo ""
    echo "Then run this script again."
    exit 1
fi

echo "✅ Server is running at http://localhost:3000"
echo ""

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

echo "🎭 Testing PayPal Webhooks Locally (No external services needed!)"
echo ""
echo "Choose a test option:"
echo ""
echo "1) Test individual webhook events"
echo "2) Simulate complete subscription flow"
echo "3) Test all webhook types"
echo "4) Custom test"
echo ""
read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo ""
        echo "📋 Available individual webhook tests:"
        echo "  a) Subscription Created"
        echo "  b) Subscription Activated" 
        echo "  c) Payment Failed"
        echo "  d) Invoice Paid"
        echo ""
        read -p "Enter your choice (a-d): " subchoice
        
        case $subchoice in
            a|A) node webhook-simulator.js created ;;
            b|B) node webhook-simulator.js activated ;;
            c|C) node webhook-simulator.js failed ;;
            d|D) node webhook-simulator.js paid ;;
            *) echo "Invalid choice" ;;
        esac
        ;;
    2)
        echo ""
        echo "🔄 Simulating complete subscription flow..."
        echo "This will send: Created → Activated → Invoice Paid → Payment Failed"
        node webhook-simulator.js flow
        ;;
    3)
        echo ""
        echo "🎪 Testing all webhook types..."
        node webhook-simulator.js all
        ;;
    4)
        echo ""
        echo "🛠️  Custom test commands:"
        echo ""
        echo "Available commands:"
        echo "  node webhook-simulator.js created    # Subscription created"
        echo "  node webhook-simulator.js activated  # Subscription activated"
        echo "  node webhook-simulator.js failed     # Payment failed"
        echo "  node webhook-simulator.js paid       # Invoice paid"
        echo "  node webhook-simulator.js flow       # Complete flow"
        echo "  node webhook-simulator.js all        # All types"
        echo ""
        echo "NPM shortcuts:"
        echo "  npm run test-webhook                 # Show help"
        echo "  npm run test-flow                    # Complete flow"
        echo "  npm run test-all                     # All types"
        ;;
    *)
        echo "Invalid choice"
        ;;
esac

echo ""
echo "✅ Done! Check your server logs to see how webhooks were processed."
echo "💡 Your server logs will show detailed webhook processing information." 