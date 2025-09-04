require('dotenv').config();
const axios = require('axios');

// PayPal API configuration
const PAYPAL_BASE_URL = process.env.PAYPAL_ENVIRONMENT === 'production' 
    ? 'https://api.paypal.com' 
    : 'https://api.sandbox.paypal.com';

const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID;
const PAYPAL_CLIENT_SECRET = process.env.PAYPAL_CLIENT_SECRET;

// Get PayPal access token
async function getAccessToken() {
    try {
        const response = await axios.post(`${PAYPAL_BASE_URL}/v1/oauth2/token`, 
            'grant_type=client_credentials',
            {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'Authorization': `Basic ${Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`).toString('base64')}`
                }
            }
        );
        
        return response.data.access_token;
    } catch (error) {
        console.error('❌ Error getting access token:', error.response?.data || error.message);
        throw error;
    }
}

// Create PayPal Product
async function createProduct(accessToken) {
    console.log('📦 Creating PayPal Product...');
    
    const productData = {
        name: "Usage-Based Billing Service",
        description: "Monthly service with usage-based pricing for API calls, storage, and compute",
        type: "SERVICE",
        category: "SOFTWARE",
        image_url: "https://example.com/logo.png",
        home_url: "https://example.com"
    };
    
    try {
        const response = await axios.post(`${PAYPAL_BASE_URL}/v1/catalogs/products`, 
            productData,
            {
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        
        console.log('✅ Product created successfully!');
        console.log(`Product ID: ${response.data.id}`);
        console.log(`Name: ${response.data.name}`);
        console.log(`Status: ${response.data.status}`);
        
        return response.data.id;
    } catch (error) {
        console.error('❌ Error creating product:', error.response?.data || error.message);
        throw error;
    }
}

// Create Usage-Based Billing Plan
async function createBillingPlan(accessToken, productId) {
    console.log('\n🏗️  Creating Usage-Based Billing Plan...');
    
    const planData = {
        product_id: productId,
        name: "Usage-Based Plan",
        description: "Monthly plan with usage-based pricing",
        status: "ACTIVE",
        billing_cycles: [
            {
                frequency: {
                    interval_unit: "MONTH",
                    interval_count: 1
                },
                tenure_type: "REGULAR",
                sequence: 1,
                total_cycles: 0,
                pricing_scheme: {
                    fixed_price: {
                        value: "10.00",
                        currency_code: "USD"
                    }
                }
            }
        ],
        payment_preferences: {
            auto_bill_outstanding: true,
            setup_fee: {
                value: "0.00",
                currency_code: "USD"
            },
            setup_fee_failure_action: "CONTINUE",
            payment_failure_threshold: 3
        },
        taxes: {
            percentage: "0.00",
            inclusive: false
        }
    };
    
    try {
        const response = await axios.post(`${PAYPAL_BASE_URL}/v1/billing/plans`, 
            planData,
            {
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        
        console.log('✅ Billing plan created successfully!');
        console.log(`Plan ID: ${response.data.id}`);
        console.log(`Name: ${response.data.name}`);
        console.log(`Status: ${response.data.status}`);
        
        return response.data.id;
    } catch (error) {
        console.error('❌ Error creating billing plan:', error.response?.data || error.message);
        throw error;
    }
}

// Create Subscription
async function createSubscription(accessToken, planId) {
    console.log('\n💳 Creating Subscription...');
    
    const subscriptionData = {
        plan_id: planId,
        start_time: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
        subscriber: {
            name: {
                given_name: "Test",
                surname: "Customer"
            },
            email_address: "test-customer@example.com"
        },
        application_context: {
            brand_name: "Your Company",
            locale: "en-US",
            shipping_preference: "NO_SHIPPING",
            user_action: "SUBSCRIBE_NOW",
            payment_method: {
                payer_selected: "PAYPAL",
                payee_preferred: "IMMEDIATE_PAYMENT_REQUIRED"
            },
            return_url: "https://paypal-ubb-webhook.onrender.com/success",
            cancel_url: "https://paypal-ubb-webhook.onrender.com/cancel"
        }
    };
    
    try {
        const response = await axios.post(`${PAYPAL_BASE_URL}/v1/billing/subscriptions`, 
            subscriptionData,
            {
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        
        console.log('✅ Subscription created successfully!');
        console.log(`Subscription ID: ${response.data.id}`);
        console.log(`Status: ${response.data.status}`);
        console.log(`Approval Link: ${response.data.links.find(l => l.rel === 'approve')?.href}`);
        
        return response.data;
    } catch (error) {
        console.error('❌ Error creating subscription:', error.response?.data || error.message);
        throw error;
    }
}

// Simulate Usage Event
async function simulateUsageEvent(accessToken, subscriptionId) {
    console.log('\n📊 Simulating Usage Event...');
    
    // Note: This is a placeholder - actual usage metering would be done through
    // PayPal's usage metering APIs or your application logic
    
    console.log('📋 Usage Event Details:');
    console.log(`Subscription ID: ${subscriptionId}`);
    console.log('Event Type: API_CALL');
    console.log('Quantity: 100');
    console.log('Unit Price: $0.01');
    console.log('Total: $1.00');
    
    console.log('\n💡 To implement real usage metering:');
    console.log('1. Use PayPal Usage Metering APIs');
    console.log('2. Track usage in your application');
    console.log('3. Send usage data to PayPal');
    console.log('4. PayPal will generate invoices based on usage');
}

// Main execution
async function main() {
    console.log('🚀 PayPal Usage-Based Billing Setup\n');
    
    // Check environment variables
    if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
        console.error('❌ Missing PayPal credentials!');
        console.log('Please set in your .env file:');
        console.log('PAYPAL_CLIENT_ID=your_client_id');
        console.log('PAYPAL_CLIENT_SECRET=your_client_secret');
        console.log('PAYPAL_ENVIRONMENT=sandbox');
        return;
    }
    
    try {
        // Step 1: Get access token
        console.log('🔑 Getting PayPal access token...');
        const accessToken = await getAccessToken();
        console.log('✅ Access token obtained\n');
        
        // Step 2: Create product
        const productId = await createProduct(accessToken);
        
        // Step 3: Create billing plan
        const planId = await createBillingPlan(accessToken, productId);
        
        // Step 4: Create subscription
        const subscription = await createSubscription(accessToken, planId);
        
        // Step 5: Simulate usage
        await simulateUsageEvent(accessToken, subscription.id);
        
        console.log('\n🎉 Setup Complete!');
        console.log('\n📋 Next Steps:');
        console.log('1. Approve the subscription using the approval link above');
        console.log('2. Monitor webhooks at: https://paypal-ubb-webhook.onrender.com/');
        console.log('3. Check PayPal Developer Dashboard for subscription status');
        console.log('4. Test usage metering and billing');
        
    } catch (error) {
        console.error('\n❌ Setup failed:', error.message);
        console.log('\n💡 Troubleshooting:');
        console.log('- Check your PayPal credentials');
        console.log('- Ensure you have the right permissions');
        console.log('- Verify your PayPal app is configured correctly');
    }
}

if (require.main === module) {
    main().catch(console.error);
}

module.exports = {
    getAccessToken,
    createProduct,
    createBillingPlan,
    createSubscription,
    simulateUsageEvent
}; 