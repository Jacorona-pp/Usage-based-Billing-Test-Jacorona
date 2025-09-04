# 🧪 **PayPal UBB End-to-End Testing Checklist**

## 🎯 **Goal: Test Complete Usage-based Billing Flow**

Your Render server is ready: `https://paypal-ubb-webhook.onrender.com/`

---

## ✅ **Phase 1: PayPal Developer Dashboard Setup**

### **1.1 Configure Webhook URL**
- [ ] Go to [developer.paypal.com](https://developer.paypal.com)
- [ ] Navigate to your app → Webhooks
- [ ] **Add Webhook** with URL: `https://paypal-ubb-webhook.onrender.com/paypal/webhook`
- [ ] **Save** and copy the Webhook ID

### **1.2 Set Webhook Event Types**
**Enable ONLY these events:**
- [ ] `BILLING.SUBSCRIPTION.CREATED`
- [ ] `BILLING.SUBSCRIPTION.ACTIVATED`
- [ ] `BILLING.SUBSCRIPTION.UPDATED`
- [ ] `BILLING.SUBSCRIPTION.EXPIRED`
- [ ] `BILLING.SUBSCRIPTION.CANCELLED`
- [ ] `BILLING.SUBSCRIPTION.SUSPENDED`
- [ ] `BILLING.SUBSCRIPTION.PAYMENT.FAILED`
- [ ] `BILLING.SUBSCRIPTION.RE-ACTIVATED`
- [ ] `INVOICING.INVOICE.PAID`
- [ ] `INVOICING.INVOICE.CANCELLED`

**⚠️ Important:** Disable all other events to avoid noise

---

## ✅ **Phase 2: Update Render Environment Variables**

### **2.1 Add PayPal Credentials**
In your Render dashboard → Environment Variables:
- [ ] `PAYPAL_CLIENT_ID` = Your PayPal app client ID
- [ ] `PAYPAL_CLIENT_SECRET` = Your PayPal app client secret
- [ ] `PAYPAL_WEBHOOK_ID` = Webhook ID from step 1.1
- [ ] `PAYPAL_ENVIRONMENT` = `sandbox`
- [ ] `NODE_ENV` = `production`

### **2.2 Redeploy**
- [ ] Click **"Manual Deploy"** in Render
- [ ] Wait for deployment to complete
- [ ] Verify server is running: `https://paypal-ubb-webhook.onrender.com/`

---

## ✅ **Phase 3: Create PayPal UBB Infrastructure**

### **3.1 Run Setup Script**
```bash
# Make sure you have PayPal credentials in .env
node setup-paypal-ubb.js
```

**Expected Output:**
- ✅ Product created with ID
- ✅ Billing plan created with ID
- ✅ Subscription created with ID and approval link

### **3.2 Approve Subscription**
- [ ] Copy the approval link from step 3.1
- [ ] Open in browser (use PayPal sandbox account)
- [ ] Complete subscription approval
- [ ] Verify subscription status is "ACTIVE"

---

## ✅ **Phase 4: Test Webhook Reception**

### **4.1 Monitor Render Logs**
- [ ] Go to Render dashboard → Your app → Logs
- [ ] Watch for incoming webhook events
- [ ] Verify webhook processing

### **4.2 Expected Webhook Events**
After subscription approval, you should see:
- [ ] `BILLING.SUBSCRIPTION.CREATED` ✅
- [ ] `BILLING.SUBSCRIPTION.ACTIVATED` ✅

### **4.3 Test Webhook Endpoint**
```bash
# Test with mock data
curl -k -X POST https://paypal-ubb-webhook.onrender.com/paypal/webhook \
  -H "Content-Type: application/json" \
  -d '{"event_type": "TEST", "resource": {"id": "test"}}'
```

---

## ✅ **Phase 5: Simulate Usage Events**

### **5.1 Create Usage Metering**
**Option A: PayPal Usage Metering API**
```bash
# Use PayPal's usage metering endpoints
# POST /v1/billing/subscriptions/{id}/usage
```

**Option B: Application Logic**
- [ ] Track API calls, storage, compute usage
- [ ] Send usage data to PayPal
- [ ] Monitor billing generation

### **5.2 Expected Usage Flow**
1. **Usage Accumulation** → Customer uses service
2. **Usage Reporting** → Your app reports to PayPal
3. **Billing Generation** → PayPal creates invoice
4. **Webhook Events** → PayPal notifies your server

---

## ✅ **Phase 6: Monitor Billing & Invoices**

### **6.1 Check PayPal Dashboard**
- [ ] Go to PayPal Developer Dashboard
- [ ] Check subscription status
- [ ] Verify usage accumulation
- [ ] Review generated invoices

### **6.2 Monitor Webhook Events**
Expected events during billing cycle:
- [ ] `INVOICING.INVOICE.PAID` (when customer pays)
- [ ] `BILLING.SUBSCRIPTION.UPDATED` (status changes)
- [ ] Usage threshold alerts (if configured)

---

## ✅ **Phase 7: Error Handling & Edge Cases**

### **7.1 Test Payment Failures**
- [ ] Simulate failed payment
- [ ] Verify `BILLING.SUBSCRIPTION.PAYMENT.FAILED` webhook
- [ ] Check subscription suspension logic

### **7.2 Test Subscription Changes**
- [ ] Cancel subscription
- [ ] Verify `BILLING.SUBSCRIPTION.CANCELLED` webhook
- [ ] Test reactivation flow

---

## ✅ **Phase 8: Production Readiness**

### **8.1 Security Verification**
- [ ] Webhook signature verification enabled
- [ ] Environment variables secured
- [ ] HTTPS enforced

### **8.2 Monitoring Setup**
- [ ] Log aggregation configured
- [ ] Error alerting enabled
- [ ] Performance metrics tracked

---

## 🚨 **Troubleshooting Common Issues**

### **Webhooks Not Received**
- [ ] Check webhook URL is correct
- [ ] Verify webhook is enabled in PayPal
- [ ] Check Render server is running
- [ ] Review Render logs for errors

### **Authentication Errors**
- [ ] Verify PayPal credentials
- [ ] Check environment variables in Render
- [ ] Ensure app has correct permissions

### **Subscription Issues**
- [ ] Verify billing plan is active
- [ ] Check subscription approval status
- [ ] Review PayPal sandbox account

---

## 🎯 **Success Criteria**

**✅ Complete UBB Flow Working:**
1. **Subscription Created** → Webhook received
2. **Subscription Activated** → Webhook received  
3. **Usage Accumulated** → Billing generated
4. **Invoice Created** → Webhook received
5. **Payment Processed** → Webhook received

**✅ All Webhook Events Processed:**
- Server responds with HTTP 200
- Events logged in Render dashboard
- Business logic executed correctly

---

## 🚀 **Next Steps After Testing**

1. **Deploy to Production** (change environment to 'production')
2. **Set up Monitoring** (logs, alerts, metrics)
3. **Configure Real Billing Plans** (pricing, limits, thresholds)
4. **Implement Usage Tracking** (API calls, storage, compute)
5. **Add Customer Management** (subscription management, billing history)

---

**🎯 Use this checklist to systematically test your PayPal UBB integration!** 