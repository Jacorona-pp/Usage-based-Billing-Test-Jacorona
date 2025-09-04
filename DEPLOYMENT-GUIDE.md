# 🚀 **Deployment Guide - Get HTTPS Domain for PayPal Webhooks**

## 🎯 **Goal: Get `https://yourdomain.com/paypal/webhook`**

## 🌐 **Option 1: Render (Recommended - FREE)**

### **Why Render?**
- ✅ **Free tier** available
- ✅ **Automatic HTTPS** with SSL certificates
- ✅ **Simple deployment** from GitHub
- ✅ **No credit card** required for free tier

### **Step-by-Step Setup:**

1. **Sign up at [render.com](https://render.com)**
   - Use GitHub account for easy setup

2. **Connect your repository**
   - Click "New +" → "Web Service"
   - Connect your GitHub repo

3. **Configure deployment:**
   - **Name**: `paypal-ubb-webhook` (or any name you want)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

4. **Set environment variables:**
   - `PAYPAL_CLIENT_ID` = Your PayPal client ID
   - `PAYPAL_CLIENT_SECRET` = Your PayPal client secret
   - `PAYPAL_WEBHOOK_ID` = Your webhook ID (set after deployment)

5. **Deploy!**
   - Click "Create Web Service"
   - Wait for build to complete

6. **Get your webhook URL:**
   ```
   https://your-app-name.onrender.com/paypal/webhook
   ```

## 🚂 **Option 2: Railway ($5/month)**

### **Why Railway?**
- ✅ **Very cheap** at $5/month
- ✅ **Automatic HTTPS**
- ✅ **Simple deployment**
- ✅ **Good performance**

### **Setup:**
1. Sign up at [railway.app](https://railway.app)
2. Connect GitHub repo
3. Deploy automatically
4. Get URL: `https://your-app-name.railway.app/paypal/webhook`

## 🦅 **Option 3: Fly.io (FREE tier)**

### **Why Fly.io?**
- ✅ **Free tier** (3 apps)
- ✅ **Global deployment**
- ✅ **Command-line deployment**

### **Setup:**
```bash
# Install Fly CLI
curl -L https://fly.io/install.sh | sh

# Login
fly auth login

# Deploy
fly launch
fly deploy

# Get URL: https://your-app-name.fly.dev/paypal/webhook
```

## 🎪 **Option 4: Heroku ($7/month)**

### **Why Heroku?**
- ✅ **Very simple** deployment
- ✅ **Automatic HTTPS**
- ✅ **Great documentation**

### **Setup:**
```bash
# Install Heroku CLI
brew install heroku/brew/heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Deploy
git push heroku main

# Get URL: https://your-app-name.herokuapp.com/paypal/webhook
```

## 🔧 **Prepare Your App for Deployment**

### **1. Update package.json scripts:**
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "build": "npm install"
  }
}
```

### **2. Set production environment:**
```bash
# In your deployment platform, set:
NODE_ENV=production
PORT=10000  # or whatever port they assign
```

### **3. Test locally first:**
```bash
# Make sure everything works locally
npm start
node webhook-simulator.js created
```

## 📋 **Deployment Checklist**

### **Before Deploying:**
- ✅ App runs locally with `npm start`
- ✅ Webhook simulator works
- ✅ All dependencies in `package.json`
- ✅ Environment variables documented

### **After Deploying:**
- ✅ App is accessible via HTTPS URL
- ✅ Test endpoint works: `https://yourdomain.com/test`
- ✅ Webhook endpoint accessible: `https://yourdomain.com/paypal/webhook`
- ✅ Configure webhook URL in PayPal Developer Dashboard

## 🎯 **Recommended Path:**

### **Phase 1: Local Development (Now)**
- ✅ Use webhook simulator
- ✅ Develop all webhook handlers
- ✅ Test business logic

### **Phase 2: Deploy to Render (Free)**
- 🔄 Get HTTPS domain
- 🔄 Configure PayPal webhook URL
- 🔄 Test with real PayPal events

### **Phase 3: Production**
- 🚀 Monitor webhook processing
- 🚀 Scale if needed
- 🚀 Add monitoring and logging

## 💰 **Cost Comparison:**

| Platform | Cost | HTTPS | Setup Difficulty |
|----------|------|-------|------------------|
| **Render** | **FREE** | ✅ | 🟢 Easy |
| Railway | $5/month | ✅ | 🟢 Easy |
| Fly.io | FREE (3 apps) | ✅ | 🟡 Medium |
| Heroku | $7/month | ✅ | 🟢 Easy |

## 🚀 **Quick Start with Render:**

1. **Go to [render.com](https://render.com)**
2. **Sign up with GitHub**
3. **Click "New +" → "Web Service"**
4. **Connect your repo**
5. **Deploy automatically**
6. **Get your HTTPS webhook URL!**

---

**🎯 Recommendation: Start with Render (FREE) to get your HTTPS domain quickly!** 