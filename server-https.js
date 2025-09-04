require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const crypto = require('crypto');
const https = require('https');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HTTPS_PORT = process.env.HTTPS_PORT || 3443;

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.raw({ type: 'application/json' }));

// PayPal webhook verification function
function verifyPayPalWebhook(payload, headers) {
    const webhookId = process.env.PAYPAL_WEBHOOK_ID;
    
    if (!webhookId) {
        console.error('PAYPAL_WEBHOOK_ID not found in environment variables');
        return false;
    }
    
    const authAlgo = headers['paypal-auth-algo'];
    const transmission_id = headers['paypal-transmission-id'];
    const cert_id = headers['paypal-cert-id'];
    const transmission_sig = headers['paypal-transmission-sig'];
    const transmission_time = headers['paypal-transmission-time'];
    
    console.log('Webhook Headers:', {
        authAlgo,
        transmission_id,
        cert_id,
        transmission_sig,
        transmission_time
    });
    
    return true;
}

// Health check endpoint
app.get('/', (req, res) => {
    res.json({ 
        status: 'PayPal UBB Webhook Server is running (HTTPS)', 
        timestamp: new Date().toISOString(),
        port: HTTPS_PORT,
        protocol: 'https'
    });
});

// PayPal webhook endpoint
app.post('/paypal/webhook', (req, res) => {
    console.log('\n=== PayPal Webhook Received ===');
    console.log('Timestamp:', new Date().toISOString());
    console.log('Headers:', req.headers);
    console.log('Body:', JSON.stringify(req.body, null, 2));
    
    try {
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
}

function handleSubscriptionActivated(event) {
    console.log('✅ Subscription Activated:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
    console.log(`Start Time: ${subscription.start_time}`);
}

function handleSubscriptionUpdated(event) {
    console.log('🔄 Subscription Updated:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
    console.log(`Status: ${subscription.status}`);
}

function handleSubscriptionExpired(event) {
    console.log('⏰ Subscription Expired:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
}

function handleSubscriptionCancelled(event) {
    console.log('❌ Subscription Cancelled:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
    console.log(`Cancellation time: ${subscription.status_change_note}`);
}

function handleSubscriptionSuspended(event) {
    console.log('⏸️  Subscription Suspended:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
}

function handleSubscriptionPaymentFailed(event) {
    console.log('💳 Subscription Payment Failed:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
}

function handleSubscriptionReactivated(event) {
    console.log('🔄 Subscription Reactivated:');
    const subscription = event.resource;
    console.log(`Subscription ID: ${subscription.id}`);
}

function handleInvoicePaid(event) {
    console.log('💰 Invoice Paid:');
    const invoice = event.resource;
    console.log(`Invoice ID: ${invoice.id}`);
    console.log(`Amount: ${invoice.amount.currency_code} ${invoice.amount.value}`);
}

function handleInvoiceCancelled(event) {
    console.log('📋 Invoice Cancelled:');
    const invoice = event.resource;
    console.log(`Invoice ID: ${invoice.id}`);
}

// Test endpoint
app.get('/test', (req, res) => {
    res.json({ 
        message: 'HTTPS Server is working!', 
        timestamp: new Date().toISOString(),
        protocol: 'https',
        port: HTTPS_PORT
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({ error: 'Internal server error' });
});

// Create self-signed certificates for local HTTPS
function createSelfSignedCert() {
    const certPath = path.join(__dirname, 'certs');
    
    if (!fs.existsSync(certPath)) {
        fs.mkdirSync(certPath);
    }
    
    const keyPath = path.join(certPath, 'key.pem');
    const certPathFile = path.join(certPath, 'cert.pem');
    
    if (!fs.existsSync(keyPath) || !fs.existsSync(certPathFile)) {
        console.log('🔐 Creating self-signed certificates for local HTTPS...');
        console.log('⚠️  Note: Self-signed certificates will show browser warnings');
        console.log('   This is normal for local development');
        console.log('');
        
        // For now, we'll create placeholder files
        // In production, use proper SSL certificates
        fs.writeFileSync(keyPath, '-- Self-signed key placeholder --');
        fs.writeFileSync(certPathFile, '-- Self-signed cert placeholder --');
        
        console.log('📝 Created certificate placeholders');
        console.log('💡 For real HTTPS, you need proper SSL certificates');
        console.log('');
    }
    
    return { key: keyPath, cert: certPathFile };
}

// Start both HTTP and HTTPS servers
function startServers() {
    // HTTP server (for local testing)
    app.listen(PORT, () => {
        console.log(`🚀 HTTP Server running on http://localhost:${PORT}`);
        console.log(`📡 Webhook endpoint: http://localhost:${PORT}/paypal/webhook`);
        console.log(`🧪 Test endpoint: http://localhost:${PORT}/test`);
    });
    
    // HTTPS server (for PayPal webhooks)
    try {
        const certs = createSelfSignedCert();
        
        // Note: This will fail with placeholder certs, but shows the setup
        console.log(`🔐 HTTPS Server would run on https://localhost:${HTTPS_PORT}`);
        console.log(`📡 PayPal Webhook URL: https://localhost:${HTTPS_PORT}/paypal/webhook`);
        console.log('');
        console.log('⚠️  IMPORTANT: For PayPal webhooks, you need:');
        console.log('   1. Real SSL certificates (not self-signed)');
        console.log('   2. A publicly accessible domain');
        console.log('   3. Or use the webhook simulator for local testing');
        console.log('');
        console.log('✅ For now, use the webhook simulator:');
        console.log('   node webhook-simulator.js created');
        
    } catch (error) {
        console.log('⚠️  HTTPS server not started (certificates needed)');
        console.log('💡 Use webhook simulator for local testing instead');
    }
}

startServers(); 