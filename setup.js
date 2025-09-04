require('dotenv').config();
const fs = require('fs');
const path = require('path');

// Configuration template
const envTemplate = `# PayPal Configuration
PAYPAL_CLIENT_ID=your_paypal_client_id_here
PAYPAL_CLIENT_SECRET=your_paypal_client_secret_here
PAYPAL_WEBHOOK_ID=your_webhook_id_here

# Server Configuration
PORT=3000
NODE_ENV=development

# PayPal Environment (sandbox or production)
PAYPAL_ENVIRONMENT=sandbox`;

async function setup() {
    console.log('🚀 PayPal UBB Webhook Server Setup\n');

    // Check if .env exists
    const envPath = path.join(__dirname, '.env');
    if (!fs.existsSync(envPath)) {
        console.log('📝 Creating .env file...');
        fs.writeFileSync(envPath, envTemplate);
        console.log('✅ .env file created! Please update it with your PayPal credentials.\n');
    } else {
        console.log('✅ .env file already exists\n');
    }

    // Check if dependencies are installed
    const packageLockPath = path.join(__dirname, 'package-lock.json');
    const nodeModulesPath = path.join(__dirname, 'node_modules');
    
    if (!fs.existsSync(packageLockPath) || !fs.existsSync(nodeModulesPath)) {
        console.log('📦 Installing dependencies...');
        console.log('Run: npm install\n');
    } else {
        console.log('✅ Dependencies already installed\n');
    }

    // Setup instructions
    console.log('📋 Next Steps:');
    console.log('1. Update .env file with your PayPal credentials');
    console.log('2. Run: npm install (if not done already)');
    console.log('3. Run: npm start');
    console.log('4. In another terminal: ./ngrok http 3000');
    console.log('5. Configure webhook in PayPal Developer Dashboard');
    console.log('\nFor detailed instructions, check the README.md file!');
}

// Run setup
setup().catch(console.error); 