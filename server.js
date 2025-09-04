require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.raw({ type: 'application/json' }));

// PayPal webhook verification function
function verifyPayPalWebhook(payload, headers) {
    // Get the webhook ID from environment variable
    const webhookId = process.env.PAYPAL_WEBHOOK_ID;
    
    if (!webhookId) {
        console.error('PAYPAL_WEBHOOK_ID not found in environment variables');
        return false;
    }
    
    // Extract headers
    const authAlgo = headers['paypal-auth-algo'];
    const transmission_id = headers['paypal-transmission-id'];
    const cert_id = headers['paypal-cert-id'];
    const transmission_sig = headers['paypal-transmission-sig'];
    const transmission_time = headers['paypal-transmission-time'];
    
    // Log for debugging
    console.log('Webhook Headers:', {
        authAlgo,
        transmission_id,
        cert_id,
        transmission_sig,
        transmission_time
    });
    
    // For now, we'll skip signature verification in development
    // In production, you should implement proper PayPal signature verification
    return true;
}

// Health check endpoint
app.get('/', (req, res) => {
    res.json({ 
        status: 'PayPal UBB Webhook Server is running', 
        timestamp: new Date().toISOString(),
        port: PORT
    });
});

// PayPal webhook endpoint
app.post('/paypal/webhook', (req, res) => {
    console.log('\n=== PayPal Webhook Received ===');
    console.log('Timestamp:', new Date().toISOString());
    console.log('Headers:', req.headers);
    console.log('Body:', JSON.stringify(req.body, null, 2));
    
    try {
        // Verify the webhook (in development, we'll accept all)
        const isValid = verifyPayPalWebhook(req.body, req.headers);
        
        if (!isValid) {
            console.error('Webhook verification failed');
            return res.status(400).json({ error: 'Webhook verification failed' });
        }
        
        const event = req.body;
        const eventType = event.event_type;
        
        console.log(`Processing event type: ${eventType}`);
        
        // Handle different webhook events
        switch (eventType) {
            case 'BILLING.SUBSCRIPTION.CREATED':
                handleSubscriptionCreated(event);
                break;
            case 'BILLING.SUBSCRIPTION.ACTIVATED':
                handleSubscriptionActivated(event);
                break;
            case 'BILLING.SUBSCRIPTION.UPDATED':
                handleSubscriptionUpdated(event);
                break;
            case 'BILLING.SUBSCRIPTION.EXPIRED':
                handleSubscriptionExpired(event);
                break;
            case 'BILLING.SUBSCRIPTION.CANCELLED':
                handleSubscriptionCancelled(event);
                break;
            case 'BILLING.SUBSCRIPTION.SUSPENDED':
                handleSubscriptionSuspended(event);
                break;
            case 'BILLING.SUBSCRIPTION.PAYMENT.FAILED':
                handleSubscriptionPaymentFailed(event);
                break;
            case 'BILLING.SUBSCRIPTION.RE-ACTIVATED':
                handleSubscriptionReactivated(event);
                break;
            case 'INVOICING.INVOICE.PAID':
                handleInvoicePaid(event);
                break;
            case 'INVOICING.INVOICE.CANCELLED':
                handleInvoiceCancelled(event);
                break;
            default:
                console.log(`Unhandled event type: ${eventType}`);
                break;
        }
        
        // Always respond with 200 to acknowledge receipt
        res.status(200).json({ message: 'Webhook processed successfully' });
        
    } catch (error) {
        console.error('Error processing webhook:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Webhook event handlers
function handleSubscriptionCreated(event) {
    console.log('📝 Subscription Created:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
    console.log(`Status: ${subscription.status}`);
    console.log(`Plan ID: ${subscription.plan_id}`);
    
    // Add your business logic here
    // e.g., save to database, send notifications, etc.
}

function handleSubscriptionActivated(event) {
    console.log('✅ Subscription Activated:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
    console.log(`Start Time: ${subscription.start_time}`);
    
    // Add your business logic here
}

function handleSubscriptionUpdated(event) {
    console.log('🔄 Subscription Updated:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
    console.log(`Status: ${subscription.status}`);
    
    // Add your business logic here
}

function handleSubscriptionExpired(event) {
    console.log('⏰ Subscription Expired:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
    
    // Add your business logic here
}

function handleSubscriptionCancelled(event) {
    console.log('❌ Subscription Cancelled:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
    console.log(`Cancellation time: ${subscription.status_change_note}`);
    
    // Add your business logic here
}

function handleSubscriptionSuspended(event) {
    console.log('⏸️  Subscription Suspended:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
    
    // Add your business logic here
}

function handleSubscriptionPaymentFailed(event) {
    console.log('💳 Subscription Payment Failed:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
    
    // Add your business logic here
    // You might want to retry payment, notify customer, etc.
}

function handleSubscriptionReactivated(event) {
    console.log('🔄 Subscription Reactivated:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
    
    // Add your business logic here
}

function handleInvoicePaid(event) {
    console.log('💰 Invoice Paid:');
    const invoice = event.resource;
    console.log(`Invoice ID: ${invoice.id}`);
    console.log(`Amount: ${invoice.amount.currency_code} ${invoice.amount.value}`);
    
    // Add your business logic here
}

function handleInvoiceCancelled(event) {
    console.log('📋 Invoice Cancelled:');
    const invoice = event.resource;
    console.log(`Invoice ID: ${invoice.id}`);
    
    // Add your business logic here
}

// Test endpoint to verify server is working
app.get('/test', (req, res) => {
    res.json({ 
        message: 'Server is working!', 
        timestamp: new Date().toISOString() 
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 PayPal UBB Webhook Server running on http://localhost:${PORT}`);
    console.log(`📡 Webhook endpoint: http://localhost:${PORT}/paypal/webhook`);
    console.log(`🧪 Test endpoint: http://localhost:${PORT}/test`);
    console.log('\nReady to receive PayPal webhooks!');
}); 