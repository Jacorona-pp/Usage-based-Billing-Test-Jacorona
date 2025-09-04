# 🏠 **Local PayPal Webhook Testing Guide**

**No ngrok or external services needed!** This guide shows you how to test PayPal Usage-based Billing webhooks completely locally on your machine.

## 🚀 **Quick Start**

1. **Make sure your server is running:**
   ```bash
   npm start
   ```
   ✅ Server should be running at `http://localhost:3000`

2. **Test a single webhook event:**
   ```bash
   node webhook-simulator.js created
   ```

3. **Test complete subscription flow:**
   ```bash
   node webhook-simulator.js flow
   ```

## 📋 **Available Commands**

### Individual Webhook Events
```bash
node webhook-simulator.js created    # Subscription created
node webhook-simulator.js activated  # Subscription activated  
node webhook-simulator.js failed     # Payment failed
node webhook-simulator.js paid       # Invoice paid
```

### Batch Testing
```bash
node webhook-simulator.js flow       # Complete subscription lifecycle
node webhook-simulator.js all        # All webhook types at once
```

### NPM Shortcuts
```bash
npm run test-webhook                 # Show help
npm run test-flow                    # Complete subscription flow  
npm run test-all                     # All webhook types
```

### Interactive Testing
```bash
./test-webhooks.sh                   # Interactive menu-driven testing
```

## 🎭 **What Gets Tested**

### Subscription Events
- ✅ `BILLING.SUBSCRIPTION.CREATED` - New subscription created
- ✅ `BILLING.SUBSCRIPTION.ACTIVATED` - Subscription activated
- 💳 `BILLING.SUBSCRIPTION.PAYMENT.FAILED` - Payment failed
- 🔄 `BILLING.SUBSCRIPTION.RE-ACTIVATED` - Subscription reactivated

### Invoice Events  
- 💰 `INVOICING.INVOICE.PAID` - Invoice paid
- 📋 `INVOICING.INVOICE.CANCELLED` - Invoice cancelled

### Complete Flow Simulation
The `flow` command simulates a realistic subscription lifecycle:
1. **Created** → Customer creates subscription
2. **Activated** → Customer approves subscription  
3. **Invoice Paid** → First payment succeeds
4. **Payment Failed** → Later payment fails

## 🔍 **How It Works**

1. **Your server runs locally** on `http://localhost:3000`
2. **Webhook simulator sends HTTP requests** directly to your local server
3. **Mock PayPal headers included** for realistic testing
4. **Real PayPal webhook payloads** used for accurate simulation
5. **Server processes webhooks** exactly as it would with real PayPal events

## 🛠️ **Server Response Monitoring**

### Watch Server Logs
Your server console will show detailed webhook processing:
```
=== PayPal Webhook Received ===
Timestamp: 2025-09-04T00:12:35.204Z
Processing event type: BILLING.SUBSCRIPTION.CREATED
📝 Subscription Created:
Subscription ID: I-BW452GLLEP1G
Status: APPROVAL_PENDING  
Plan ID: P-5ML4271244454362WXNWU5NQ
```

### Test Server Health
```bash
curl http://localhost:3000/test
# Response: {"message":"Server is working!","timestamp":"..."}
```

## 🧪 **Webhook Payloads**

All webhook events use realistic PayPal data structures:
- **Subscription IDs**: `I-BW452GLLEP1G`
- **Plan IDs**: `P-5ML4271244454362WXNWU5NQ`
- **Invoice IDs**: `INV2-XRXR-XRXR-XRXR-XRXR`
- **Customer Info**: test@example.com, John Doe
- **Amounts**: $10.00 subscriptions, $25.00 invoices

## ✅ **Benefits of Local Testing**

- ✅ **No external dependencies** - Works offline
- ✅ **No security restrictions** - No need for tunnel services  
- ✅ **Instant feedback** - Immediate webhook processing
- ✅ **Repeatable tests** - Run same scenarios multiple times
- ✅ **Debugging friendly** - Full control over timing and data
- ✅ **Company compliant** - No unauthorized software needed

## 🔄 **Integration with Real PayPal**

When ready for production:
1. Replace webhook simulator calls with real PayPal webhook configuration
2. Your webhook processing code remains exactly the same
3. Same event types and data structures are used
4. Only the source of webhooks changes (PayPal → Local simulator)

## 🐛 **Troubleshooting**

### Server Not Responding
```bash
# Check if server is running
curl http://localhost:3000/test

# If not running, start it:
npm start
```

### Port Already in Use
```bash
# Check what's using port 3000
lsof -i :3000

# Kill the process
kill -9 $(lsof -Pi :3000 -sTCP:LISTEN -t)
```

### Missing Dependencies
```bash
npm install
```

---

**🎯 You now have a complete PayPal webhook testing environment running entirely on your local machine!** 