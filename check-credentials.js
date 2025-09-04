require('dotenv').config();

console.log('PayPal Credentials Check\n');

// Check environment variables
const clientId = process.env.PAYPAL_CLIENT_ID;
const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
const environment = process.env.PAYPAL_ENVIRONMENT;
const webhookId = process.env.PAYPAL_WEBHOOK_ID;

console.log('Current Configuration:');
console.log(`CLIENT_ID: ${clientId ? clientId.substring(0, 10) + '...' : 'NOT SET'}`);
console.log(`CLIENT_SECRET: ${clientSecret ? clientSecret.substring(0, 10) + '...' : 'NOT SET'}`);
console.log(`ENVIRONMENT: ${environment || 'NOT SET'}`);
console.log(`WEBHOOK_ID: ${webhookId || 'NOT SET'}`);

console.log('\nStatus:');
if (clientId && clientId !== 'your_paypal_client_id_here') {
    console.log('PAYPAL_CLIENT_ID: Configured');
} else {
    console.log('PAYPAL_CLIENT_ID: Needs configuration');
}

if (clientSecret && clientSecret !== 'your_paypal_client_secret_here') {
    console.log('PAYPAL_CLIENT_SECRET: Configured');
} else {
    console.log('PAYPAL_CLIENT_SECRET: Needs configuration');
}

if (environment) {
    console.log(`PAYPAL_ENVIRONMENT: ${environment}`);
} else {
    console.log('PAYPAL_ENVIRONMENT: Needs configuration');
}

if (webhookId && webhookId !== 'your_webhook_id_here') {
    console.log('PAYPAL_WEBHOOK_ID: Configured');
} else {
    console.log('PAYPAL_WEBHOOK_ID: Needs configuration (set after webhook creation)');
}

console.log('\nTo configure credentials:');
console.log('1. Go to https://developer.paypal.com');
console.log('2. My Apps & Credentials → Create App');
console.log('3. Copy Client ID and Client Secret');
console.log('4. Update your .env file');
console.log('5. Run: npm run setup-ubb');

console.log('\nFor testing, use Sandbox environment');
console.log('Webhook ID will be set after creating webhook in PayPal'); 