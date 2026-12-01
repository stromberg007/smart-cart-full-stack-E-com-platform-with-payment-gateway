const http = require('http');
const https = require('https');

// =========================================================================
// ⚠️ IMPORTANT: REPLACE THESE WITH YOUR OWN RAZORPAY API KEYS ⚠️
// 1. Go to https://dashboard.razorpay.com/ -> Account Settings -> API Keys
// 2. Generate a Test Key and paste the ID and Secret below:
// =========================================================================
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || 'YOUR_RAZORPAY_KEY_ID';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || 'YOUR_RAZORPAY_KEY_SECRET';

const PORT = 3001;

const server = http.createServer((req, res) => {
  // CORS Headers so the frontend can communicate with this backend
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // /create-order Endpoint
  if (req.url === '/create-order' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const { amount, currency } = JSON.parse(body);

        // Prepare order data for Razorpay API
        const data = JSON.stringify({
          amount: amount, // Amount is in currency subunits (e.g., paise)
          currency: currency || "INR",
          receipt: "rcpt_" + Math.random().toString(36).substring(2, 10)
        });

        // Set up the secure HTTPS request to Razorpay's servers
        const options = {
          hostname: 'api.razorpay.com',
          port: 443,
          path: '/v1/orders',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(data),
            // Authorization uses Basic Auth with Key ID and Secret
            'Authorization': 'Basic ' + Buffer.from(RAZORPAY_KEY_ID + ':' + RAZORPAY_KEY_SECRET).toString('base64')
          }
        };

        const rzpReq = https.request(options, (rzpRes) => {
          let responseData = '';
          rzpRes.on('data', chunk => { responseData += chunk; });
          rzpRes.on('end', () => {
            // Forward the Razorpay response back to the frontend
            res.writeHead(rzpRes.statusCode, { 'Content-Type': 'application/json' });
            res.end(responseData);
          });
        });

        rzpReq.on('error', (e) => {
          console.error("Razorpay API Error:", e);
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Failed to contact Razorpay', details: e.message }));
        });

        // Send the order data to Razorpay
        rzpReq.write(data);
        rzpReq.end();
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
      }
    });
  } else {
    // 404 Not Found for any other routes
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Route not found' }));
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`========================================================`);
  console.log(`✅ Backend Server is running at http://localhost:${PORT}`);
  console.log(`========================================================`);
  console.log(`⚠️  ACTION REQUIRED:`);
  console.log(`Please ensure you update RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET`);
  console.log(`in server.js before testing the frontend checkout.`);
  console.log(`========================================================`);
});
