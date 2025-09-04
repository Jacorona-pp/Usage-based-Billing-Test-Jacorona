# PayPal Usage-Based Billing (UBB) Webhook Server

A Node.js Express server for handling PayPal Usage-Based Billing webhooks with local development support using ngrok.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

1. Copy `.env.example` to `.env`
2. Update the following values in `.env`:
   - `PAYPAL_CLIENT_ID`: Your PayPal app's client ID from the PayPal Developer Dashboard
   - `PAYPAL_CLIENT_SECRET`: Your PayPal app's client secret
   - `PAYPAL_WEBHOOK_ID`: The webhook ID from PayPal (we'll get this in step 4)

### 3. Start the Server

```bash
# Development mode with auto-restart
npm run dev

# Or production mode
npm start
```

The server will start on `http://localhost:3000`

### 4. Set Up ngrok Tunnel

1. Make sure ngrok is working properly:
   ```bash
   # Make ngrok executable if needed
   chmod +x ./ngrok
   
   # Start ngrok tunnel
   ./ngrok http 3000
   ```

2. Copy the HTTPS URL from ngrok (e.g., `https://abc123.ngrok.io`)

### 5. Configure PayPal Webhook

1. Go to [PayPal Developer Dashboard](https://developer.paypal.com/)
2. Navigate to your app
3. Go to "Webhooks" section
4. Click "Add Webhook"
5. Set Webhook URL to: `https://your-ngrok-url.ngrok.io/paypal/webhook`
6. Select the following event types:
   - `BILLING.SUBSCRIPTION.CREATED`
   - `BILLING.SUBSCRIPTION.ACTIVATED`
   - `BILLING.SUBSCRIPTION.UPDATED`
   - `BILLING.SUBSCRIPTION.EXPIRED`
   - `BILLING.SUBSCRIPTION.CANCELLED`
   - `BILLING.SUBSCRIPTION.SUSPENDED`
   - `BILLING.SUBSCRIPTION.PAYMENT.FAILED`
   - `BILLING.SUBSCRIPTION.RE-ACTIVATED`
   - `INVOICING.INVOICE.PAID`
   - `INVOICING.INVOICE.CANCELLED`
7. Save the webhook
8. Copy the Webhook ID and update it in your `.env` file

### 6. Test the Setup

1. **Test server locally:**
   ```bash
   curl http://localhost:3000/test
   ```

2. **Test via ngrok:**
   ```bash
   curl https://your-ngrok-url.ngrok.io/test
   ```

3. **Test webhook endpoint:**
   ```bash
   curl -X POST https://your-ngrok-url.ngrok.io/paypal/webhook \
     -H "Content-Type: application/json" \
     -d '{"event_type": "BILLING.SUBSCRIPTION.CREATED", "resource": {"id": "test-123"}}'
   ```

## API Endpoints

### Health Check
- **GET** `/` - Server status
- **GET** `/test` - Test endpoint

### Webhook
- **POST** `/paypal/webhook` - PayPal webhook endpoint

## Webhook Events Handled

The server handles the following PayPal webhook events:

- ✅ `BILLING.SUBSCRIPTION.CREATED` - New subscription created
- ✅ `BILLING.SUBSCRIPTION.ACTIVATED` - Subscription activated
- 🔄 `BILLING.SUBSCRIPTION.UPDATED` - Subscription updated
- ⏰ `BILLING.SUBSCRIPTION.EXPIRED` - Subscription expired
- ❌ `BILLING.SUBSCRIPTION.CANCELLED` - Subscription cancelled
- ⏸️ `BILLING.SUBSCRIPTION.SUSPENDED` - Subscription suspended
- 💳 `BILLING.SUBSCRIPTION.PAYMENT.FAILED` - Payment failed
- 🔄 `BILLING.SUBSCRIPTION.RE-ACTIVATED` - Subscription reactivated
- 💰 `INVOICING.INVOICE.PAID` - Invoice paid
- 📋 `INVOICING.INVOICE.CANCELLED` - Invoice cancelled

## Troubleshooting

### ngrok Issues

If ngrok is not working:

1. **Make sure ngrok is executable:**
   ```bash
   chmod +x ./ngrok
   ```

2. **Check if you have an ngrok account:**
   - Sign up at https://ngrok.com
   - Get your authtoken
   - Configure it: `./ngrok authtoken YOUR_AUTHTOKEN`

3. **Try a different port:**
   ```bash
   ./ngrok http 3000
   ```

4. **Check for conflicting processes:**
   ```bash
   lsof -i :3000
   ```

### Webhook Verification

- In development, webhook signature verification is disabled for easier testing
- In production, implement proper PayPal signature verification
- Make sure your webhook URL is publicly accessible via HTTPS

### Common Issues

1. **"Connection refused" errors:** Make sure your server is running on port 3000
2. **ngrok tunnel not working:** Check your ngrok installation and account setup
3. **Webhooks not received:** Verify the webhook URL in PayPal Developer Dashboard
4. **Environment variables not loaded:** Make sure `.env` file exists and has correct values

## Development

The server includes detailed logging for all webhook events. Check the console output to see:
- Incoming webhook headers
- Event types and data
- Processing status

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production` in your environment
2. Use a proper domain instead of ngrok
3. Implement proper PayPal webhook signature verification
4. Add database integration for storing webhook events
5. Add proper error handling and monitoring 