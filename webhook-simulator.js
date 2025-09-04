require('dotenv').config();
const axios = require('axios');

const SERVER_URL = process.env.WEBHOOK_TEST_URL || 'http://localhost:3000';
const WEBHOOK_ENDPOINT = '/paypal/webhook';

// Mock PayPal webhook events for testing
const mockEvents = {
    subscriptionCreated: {
        id: "WH-EVENT-12345",
        event_version: "1.0",
        create_time: new Date().toISOString(),
        resource_type: "subscription",
        event_type: "BILLING.SUBSCRIPTION.CREATED",
        summary: "A billing subscription was created",
        resource: {
            id: "I-BW452GLLEP1G",
            plan_id: "P-5ML4271244454362WXNWU5NQ",
            status: "APPROVAL_PENDING",
            status_change_note: "Subscription created",
            status_update_time: new Date().toISOString(),
            start_time: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
            quantity: "1",
            shipping_amount: {
                currency_code: "USD",
                value: "0.00"
            },
            subscriber: {
                email_address: "test@example.com",
                payer_id: "SUBSCRIBER123",
                name: {
                    given_name: "John",
                    surname: "Doe"
                }
            },
            create_time: new Date().toISOString(),
            plan_overridden: false,
            links: [
                {
                    href: "https://api.sandbox.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G",
                    rel: "self",
                    method: "GET"
                }
            ]
        }
    },

    subscriptionActivated: {
        id: "WH-EVENT-12346",
        event_version: "1.0",
        create_time: new Date().toISOString(),
        resource_type: "subscription",
        event_type: "BILLING.SUBSCRIPTION.ACTIVATED",
        summary: "A billing subscription was activated",
        resource: {
            id: "I-BW452GLLEP1G",
            plan_id: "P-5ML4271244454362WXNWU5NQ",
            status: "ACTIVE",
            status_change_note: "Subscription activated",
            status_update_time: new Date().toISOString(),
            start_time: new Date().toISOString(),
            quantity: "1",
            subscriber: {
                email_address: "test@example.com",
                payer_id: "SUBSCRIBER123",
                name: {
                    given_name: "John",
                    surname: "Doe"
                }
            },
            billing_info: {
                outstanding_balance: {
                    currency_code: "USD",
                    value: "0.00"
                },
                cycle_executions: [
                    {
                        tenure_type: "TRIAL",
                        sequence: 1,
                        cycles_completed: 0,
                        cycles_remaining: 0
                    },
                    {
                        tenure_type: "REGULAR",
                        sequence: 2,
                        cycles_completed: 0,
                        cycles_remaining: 0
                    }
                ]
            }
        }
    },

    subscriptionPaymentFailed: {
        id: "WH-EVENT-12347",
        event_version: "1.0",
        create_time: new Date().toISOString(),
        resource_type: "subscription",
        event_type: "BILLING.SUBSCRIPTION.PAYMENT.FAILED",
        summary: "A billing subscription payment failed",
        resource: {
            id: "I-BW452GLLEP1G",
            plan_id: "P-5ML4271244454362WXNWU5NQ",
            status: "ACTIVE",
            status_change_note: "Payment failed",
            status_update_time: new Date().toISOString(),
            billing_info: {
                outstanding_balance: {
                    currency_code: "USD",
                    value: "10.00"
                },
                failed_payments_count: 1,
                last_payment: {
                    amount: {
                        currency_code: "USD",
                        value: "10.00"
                    },
                    time: new Date().toISOString(),
                    status: "FAILED"
                }
            }
        }
    },

    invoicePaid: {
        id: "WH-EVENT-12348",
        event_version: "1.0",
        create_time: new Date().toISOString(),
        resource_type: "invoice",
        event_type: "INVOICING.INVOICE.PAID",
        summary: "An invoice was paid",
        resource: {
            id: "INV2-XRXR-XRXR-XRXR-XRXR",
            status: "PAID",
            detail: {
                invoice_number: "INV-2023-0001",
                currency_code: "USD",
                invoice_date: new Date().toISOString().split('T')[0],
                payment_term: {
                    term_type: "NET_10",
                    due_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                }
            },
            invoicer: {
                name: {
                    business_name: "Your Business"
                },
                email_address: "billing@yourbusiness.com"
            },
            primary_recipients: [
                {
                    billing_info: {
                        name: {
                            given_name: "John",
                            surname: "Doe"
                        },
                        email_address: "customer@example.com"
                    }
                }
            ],
            amount: {
                currency_code: "USD",
                value: "25.00",
                breakdown: {
                    item_total: {
                        currency_code: "USD",
                        value: "25.00"
                    }
                }
            }
        }
    }
};

// Function to send webhook event to local server
async function sendWebhookEvent(eventType, customPayload = null) {
    const event = customPayload || mockEvents[eventType];
    
    if (!event) {
        console.error(`❌ Unknown event type: ${eventType}`);
        return;
    }

    try {
        console.log(`📤 Sending ${event.event_type} webhook to ${SERVER_URL}${WEBHOOK_ENDPOINT}`);
        console.log('📋 Payload:', JSON.stringify(event, null, 2));
        
        const response = await axios.post(`${SERVER_URL}${WEBHOOK_ENDPOINT}`, event, {
            headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'PayPal/AUHD-214.0-57108230',
                'paypal-auth-algo': 'SHA256withRSA',
                'paypal-transmission-id': `TRANSMISSION-${Date.now()}`,
                'paypal-cert-id': 'CERT12345',
                'paypal-transmission-sig': 'mock-signature-for-testing',
                'paypal-transmission-time': new Date().toISOString()
            },
            timeout: 5000
        });

        console.log(`✅ Webhook sent successfully! Status: ${response.status}`);
        console.log('📥 Server response:', response.data);
        
    } catch (error) {
        if (error.code === 'ECONNREFUSED') {
            console.error('❌ Connection refused! Make sure your server is running on port 3000');
            console.log('💡 Start your server with: npm start');
        } else if (error.response) {
            console.error(`❌ Server responded with status ${error.response.status}`);
            console.error('Response:', error.response.data);
        } else {
            console.error('❌ Error sending webhook:', error.message);
        }
    }
}

// Function to send multiple events in sequence
async function simulateSubscriptionFlow() {
    console.log('🎭 Simulating complete subscription flow...\n');
    
    const events = [
        { type: 'subscriptionCreated', delay: 0 },
        { type: 'subscriptionActivated', delay: 2000 },
        { type: 'invoicePaid', delay: 4000 },
        { type: 'subscriptionPaymentFailed', delay: 6000 }
    ];
    
    for (const { type, delay } of events) {
        if (delay > 0) {
            console.log(`⏳ Waiting ${delay/1000} seconds...\n`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
        await sendWebhookEvent(type);
        console.log('─'.repeat(50) + '\n');
    }
    
    console.log('✅ Subscription flow simulation complete!');
}

// CLI interface
async function main() {
    const args = process.argv.slice(2);
    const command = args[0];
    
    console.log('🧪 PayPal Webhook Simulator (Local Testing)\n');
    
    // Check if server is running
    try {
        await axios.get(`${SERVER_URL}/test`, { timeout: 2000 });
        console.log(`✅ Server is running at ${SERVER_URL}\n`);
    } catch (error) {
        console.error(`❌ Server not responding at ${SERVER_URL}`);
        console.log('💡 Start your server with: npm start\n');
        process.exit(1);
    }
    
    switch (command) {
        case 'created':
            await sendWebhookEvent('subscriptionCreated');
            break;
        case 'activated':
            await sendWebhookEvent('subscriptionActivated');
            break;
        case 'failed':
            await sendWebhookEvent('subscriptionPaymentFailed');
            break;
        case 'paid':
            await sendWebhookEvent('invoicePaid');
            break;
        case 'flow':
            await simulateSubscriptionFlow();
            break;
        case 'all':
            console.log('🎭 Sending all webhook types...\n');
            for (const eventType of Object.keys(mockEvents)) {
                await sendWebhookEvent(eventType);
                console.log('─'.repeat(30));
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
            break;
        default:
            console.log('📋 Available commands:');
            console.log('  node webhook-simulator.js created    # Subscription created');
            console.log('  node webhook-simulator.js activated  # Subscription activated');
            console.log('  node webhook-simulator.js failed     # Payment failed');
            console.log('  node webhook-simulator.js paid       # Invoice paid');
            console.log('  node webhook-simulator.js flow       # Complete subscription flow');
            console.log('  node webhook-simulator.js all        # All webhook types');
            console.log('\n💡 Make sure your server is running: npm start');
            break;
    }
}

if (require.main === module) {
    main().catch(console.error);
}

module.exports = { sendWebhookEvent, mockEvents }; 