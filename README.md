# Usage-based-Billing-Test-Jacorona

A Node.js Express server for handling PayPal Usage-Based Billing webhooks with local development support and webhook simulation.

## Overview

This project provides a complete solution for PayPal Usage-based Billing (UBB) webhook processing, including:
- Local webhook testing without external dependencies
- Production deployment with HTTPS support
- Comprehensive PayPal webhook event handling
- PayPal UBB infrastructure setup and management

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

### 4. Local Webhook Testing

This project includes a webhook simulator for local testing without external services:

```bash
# Test individual webhook events
node webhook-simulator.js created
node webhook-simulator.js activated
node webhook-simulator.js failed

# Test complete subscription flow
node webhook-simulator.js flow

# Interactive testing menu
./test-webhooks.sh
```

### 5. Configure PayPal Webhook

1. Go to [PayPal Developer Dashboard](https://developer.paypal.com/)
2. Navigate to your app
3. Go to "Webhooks" section
4. Click "Add Webhook"
5. Set Webhook URL to: `https://your-deployed-domain.com/paypal/webhook`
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

### 6. Test End-to-End

1. **Test server locally:**
   ```bash
   curl http://localhost:3000/test
   ```

2. **Test webhook endpoint:**
   ```bash
   curl -X POST http://localhost:3000/paypal/webhook \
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

- `BILLING.SUBSCRIPTION.CREATED` - New subscription created
- `BILLING.SUBSCRIPTION.ACTIVATED` - Subscription activated
- `BILLING.SUBSCRIPTION.UPDATED` - Subscription updated
- `BILLING.SUBSCRIPTION.EXPIRED` - Subscription expired
- `BILLING.SUBSCRIPTION.CANCELLED` - Subscription cancelled
- `BILLING.SUBSCRIPTION.SUSPENDED` - Subscription suspended
- `BILLING.SUBSCRIPTION.PAYMENT.FAILED` - Payment failed
- `BILLING.SUBSCRIPTION.RE-ACTIVATED` - Subscription reactivated
- `INVOICING.INVOICE.PAID` - Invoice paid
- `INVOICING.INVOICE.CANCELLED` - Invoice cancelled

## Local Development

### Webhook Simulator

The project includes a comprehensive webhook simulator for local testing:

```bash
# Available commands
npm run test-webhook    # Show help
npm run test-flow       # Complete subscription flow
npm run test-all        # All webhook types
```

### Benefits of Local Testing

- No external dependencies required
- Instant feedback and testing
- Same webhook processing logic as production
- Company policy compliant

## PayPal UBB Setup

### Create Infrastructure

Set up PayPal products, billing plans, and subscriptions:

```bash
npm run setup-ubb
```

This script will:
1. Create a PayPal product for your service
2. Create a usage-based billing plan
3. Create a test subscription
4. Provide approval links for testing

### Monitor Webhooks

After setting up PayPal infrastructure, monitor webhook events:
- Check Render dashboard logs
- Use the webhook simulator for testing
- Verify event processing in real-time

## Troubleshooting

### Webhook Verification

- In development, webhook signature verification is disabled for easier testing
- In production, implement proper PayPal signature verification
- Make sure your webhook URL is publicly accessible via HTTPS

### Common Issues

1. **"Connection refused" errors:** Make sure your server is running on port 3000
2. **Webhooks not received:** Verify the webhook URL in PayPal Developer Dashboard
3. **Environment variables not loaded:** Make sure `.env` file exists and has correct values
4. **PayPal authentication errors:** Check your PayPal credentials and app permissions

## Development

The server includes detailed logging for all webhook events. Check the console output to see:
- Incoming webhook headers
- Event types and data
- Processing status

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production` in your environment
2. Deploy to a cloud service (Render, Heroku, AWS, etc.)
3. Implement proper PayPal webhook signature verification
4. Add database integration for storing webhook events
5. Add proper error handling and monitoring

## Available Scripts

```bash
npm start              # Start production server
npm run dev            # Start development server with auto-restart
npm run setup-ubb      # Create PayPal UBB infrastructure
npm run test-webhook   # Show webhook testing options
npm run test-flow      # Test complete subscription flow
npm run test-all       # Test all webhook types
```

## Project Structure

```
├── server.js                 # Main Express server
├── webhook-simulator.js      # Local webhook testing
├── setup-paypal-ubb.js      # PayPal UBB setup
├── test-webhooks.sh         # Interactive testing script
├── check-credentials.js     # Credential verification
├── examples/                # Usage examples
├── render.yaml              # Render deployment config
└── README.md                # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC License - see package.json for details 