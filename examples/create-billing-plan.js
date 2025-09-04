require('dotenv').config();
const paypal = require('@paypal/checkout-server-sdk');

// PayPal environment setup
function environment() {
    const clientId = process.env.PAYPAL_CLIENT_ID;
    const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
    const env = process.env.PAYPAL_ENVIRONMENT || 'sandbox';
    
    if (env === 'production') {
        return new paypal.core.LiveEnvironment(clientId, clientSecret);
    }
    return new paypal.core.SandboxEnvironment(clientId, clientSecret);
}

const client = new paypal.core.PayPalHttpClient(environment());

// Example: Create a Usage-Based Billing Plan
async function createUsageBasedBillingPlan() {
    console.log('🏗️  Creating PayPal Usage-Based Billing Plan...\n');

    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer("return=representation");
    
    // This is a simplified example - you'll need to use PayPal's Billing Plans API
    // For actual UBB, you need to create plans via PayPal's REST API
    
    const planData = {
        "product_id": "PROD-XXCD1234QWER65782",  // Replace with your product ID
        "name": "Usage-Based Billing Plan",
        "description": "Monthly plan with usage-based pricing",
        "status": "ACTIVE",
        "billing_cycles": [
            {
                "frequency": {
                    "interval_unit": "MONTH",
                    "interval_count": 1
                },
                "tenure_type": "REGULAR",
                "sequence": 1,
                "total_cycles": 0, // 0 means infinite
                "pricing_scheme": {
                    "fixed_price": {
                        "value": "10.00",
                        "currency_code": "USD"
                    }
                }
            }
        ],
        "payment_preferences": {
            "auto_bill_outstanding": true,
            "setup_fee": {
                "value": "0.00",
                "currency_code": "USD"
            },
            "setup_fee_failure_action": "CONTINUE",
            "payment_failure_threshold": 3
        },
        "taxes": {
            "percentage": "10.00",
            "inclusive": false
        }
    };

    try {
        // Note: This is a placeholder - use PayPal's Billing Plans API
        console.log('📋 Plan Configuration:');
        console.log(JSON.stringify(planData, null, 2));
        console.log('\n✅ This is an example configuration.');
        console.log('🔗 Use PayPal\'s REST API to create the actual billing plan:');
        console.log('POST https://api.sandbox.paypal.com/v1/billing/plans');
        console.log('\n📖 Full API documentation:');
        console.log('https://developer.paypal.com/docs/api/subscriptions/v1/#plans_create');
        
    } catch (error) {
        console.error('❌ Error creating billing plan:', error);
    }
}

// Example: Create a Product (required for billing plans)
async function createProduct() {
    console.log('📦 Creating PayPal Product...\n');
    
    const productData = {
        "name": "Usage-Based Service",
        "description": "Monthly service with usage-based pricing",
        "type": "SERVICE",
        "category": "SOFTWARE"
    };
    
    console.log('📋 Product Configuration:');
    console.log(JSON.stringify(productData, null, 2));
    console.log('\n✅ This is an example configuration.');
    console.log('🔗 Use PayPal\'s REST API to create the product:');
    console.log('POST https://api.sandbox.paypal.com/v1/catalogs/products');
    console.log('\n📖 Full API documentation:');
    console.log('https://developer.paypal.com/docs/api/catalog-products/v1/#products_create');
}

// Example: Create a Subscription
async function createSubscription() {
    console.log('💳 Creating PayPal Subscription...\n');
    
    const subscriptionData = {
        "plan_id": "P-5ML4271244454362WXNWU5NQ", // Replace with your plan ID
        "start_time": new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
        "subscriber": {
            "name": {
                "given_name": "John",
                "surname": "Doe"
            },
            "email_address": "customer@example.com"
        },
        "application_context": {
            "brand_name": "Your Company Name",
            "locale": "en-US",
            "shipping_preference": "NO_SHIPPING",
            "user_action": "SUBSCRIBE_NOW",
            "payment_method": {
                "payer_selected": "PAYPAL",
                "payee_preferred": "IMMEDIATE_PAYMENT_REQUIRED"
            },
            "return_url": "https://your-website.com/success",
            "cancel_url": "https://your-website.com/cancel"
        }
    };
    
    console.log('📋 Subscription Configuration:');
    console.log(JSON.stringify(subscriptionData, null, 2));
    console.log('\n✅ This is an example configuration.');
    console.log('🔗 Use PayPal\'s REST API to create the subscription:');
    console.log('POST https://api.sandbox.paypal.com/v1/billing/subscriptions');
    console.log('\n📖 Full API documentation:');
    console.log('https://developer.paypal.com/docs/api/subscriptions/v1/#subscriptions_create');
}

// Main function
async function main() {
    const args = process.argv.slice(2);
    const command = args[0];
    
    switch (command) {
        case 'product':
            await createProduct();
            break;
        case 'plan':
            await createUsageBasedBillingPlan();
            break;
        case 'subscription':
            await createSubscription();
            break;
        default:
            console.log('🛠️  PayPal UBB Examples\n');
            console.log('Usage:');
            console.log('  node examples/create-billing-plan.js product       # Create product example');
            console.log('  node examples/create-billing-plan.js plan          # Create billing plan example');
            console.log('  node examples/create-billing-plan.js subscription  # Create subscription example');
            console.log('\nNote: These are configuration examples.');
            console.log('Use PayPal\'s REST API to create actual resources.');
            break;
    }
}

if (require.main === module) {
    main().catch(console.error);
} 