const express = require('express');
const os = require('os');
const fs = require('fs');
const app = express();
const port = process.env.PORT || 3000;

// Request logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const log = `${timestamp} - ${req.method} ${req.url} - ${req.ip}\n`;
  const logDir = process.env.LOG_DIR || './logs';
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }
  fs.appendFileSync(`${logDir}/access.log`, log);
  next();
});

// Serve static files
app.use(express.static('public'));
app.use(express.json());

// Server info
const serverInfo = {
  hostname: os.hostname(),
  platform: os.platform(),
  version: '1.0.0'
};

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    hostname: os.hostname(),
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: serverInfo.version
  });
});

// Main page with full HTML
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>E-Commerce Portal v${serverInfo.version}</title>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          padding: 20px;
        }
        .container {
          max-width: 1200px;
          margin: 50px auto;
          background: white;
          border-radius: 15px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }
        h1 {
          color: #667eea;
          margin-bottom: 10px;
          font-size: 2.5em;
        }
        .version-badge {
          display: inline-block;
          background: #667eea;
          color: white;
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 0.9em;
          margin-left: 10px;
        }
        .subtitle {
          color: #666;
          margin-bottom: 30px;
          font-size: 1.2em;
        }
        .server-info {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 25px;
          border-radius: 10px;
          margin: 30px 0;
          border-left: 5px solid #667eea;
        }
        .server-info h3 {
          color: #333;
          margin-bottom: 15px;
        }
        .server-info p {
          margin: 8px 0;
          color: #555;
        }
        .server-info strong {
          color: #667eea;
        }
        .badge {
          display: inline-block;
          background: #667eea;
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.85em;
          margin: 5px 5px 5px 0;
          font-weight: 600;
        }
        .products {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 25px;
          margin: 40px 0;
        }
        .product {
          background: white;
          border: 2px solid #e0e0e0;
          border-radius: 12px;
          padding: 25px;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .product:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
          border-color: #667eea;
        }
        .product h3 {
          color: #333;
          margin-bottom: 10px;
          font-size: 1.4em;
        }
        .product p {
          color: #666;
          margin-bottom: 15px;
          line-height: 1.6;
        }
        .price {
          color: #667eea;
          font-size: 28px;
          font-weight: bold;
        }
        .section-title {
          color: #333;
          margin: 40px 0 20px 0;
          font-size: 2em;
        }
        footer {
          text-align: center;
          margin-top: 50px;
          padding-top: 30px;
          border-top: 2px solid #e0e0e0;
          color: #666;
        }
        .demo-banner {
          background: #ffeaa7;
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 30px;
          border-left: 5px solid #fdcb6e;
        }
        .demo-banner strong {
          color: #d63031;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="demo-banner">
          <strong>🚀 DEMO MODE:</strong> Zero-downtime deployments with Ansible Automation Platform
        </div>

        <h1>🛒 E-Commerce Portal<span class="version-badge">v${serverInfo.version}</span></h1>
        <p class="subtitle">High-Availability Web Application Demo</p>

        <div class="server-info">
          <h3>📊 Backend Server Information</h3>
          <p><strong>Hostname:</strong> ${serverInfo.hostname}</p>
          <p><strong>Version:</strong> ${serverInfo.version}</p>
          <p><strong>Platform:</strong> ${serverInfo.platform}</p>
          <p><strong>Uptime:</strong> ${Math.floor(process.uptime())} seconds</p>
          <div style="margin-top: 15px;">
            <span class="badge">✅ Load Balanced</span>
            <span class="badge">🔄 Zero Downtime</span>
            <span class="badge">🔧 Auto-Healing</span>
            <span class="badge">📦 Kubernetes</span>
          </div>
        </div>

        <h2 class="section-title">Featured Products</h2>
        <div class="products">
          <div class="product">
            <h3>🎮 Gaming Laptop</h3>
            <p>Ultra high-performance laptop with RTX 4090 graphics</p>
            <div class="price">$1,299</div>
          </div>
          <div class="product">
            <h3>📱 Smartphone Pro</h3>
            <p>Latest flagship smartphone with AI camera</p>
            <div class="price">$899</div>
          </div>
          <div class="product">
            <h3>🎧 Wireless Headphones</h3>
            <p>Premium noise-cancelling with 40h battery</p>
            <div class="price">$299</div>
          </div>
          <div class="product">
            <h3>⌚ Smart Watch Ultra</h3>
            <p>Advanced fitness tracking with GPS</p>
            <div class="price">$399</div>
          </div>
        </div>

        <footer>
          <p><strong>Powered by Ansible Automation Platform</strong></p>
          <p>Rolling Updates • Zero Downtime • MetalLB LoadBalancer</p>
          <p style="margin-top: 10px; font-size: 0.9em;">
            Refresh to see different backend servers
          </p>
        </footer>
      </div>
    </body>
    </html>
  `);
});

// API endpoint for products
app.get('/api/products', (req, res) => {
  const products = [
    { id: 1, name: 'Gaming Laptop', price: 1299, category: 'Electronics', stock: 15 },
    { id: 2, name: 'Smartphone Pro', price: 899, category: 'Electronics', stock: 42 },
    { id: 3, name: 'Wireless Headphones', price: 299, category: 'Audio', stock: 87 },
    { id: 4, name: 'Smart Watch Ultra', price: 399, category: 'Wearables', stock: 23 }
  ];
  res.json({
    products,
    server: os.hostname(),
    timestamp: new Date().toISOString(),
    version: serverInfo.version
  });
});

// Start server
app.listen(port, '0.0.0.0', () => {
  console.log(`E-Commerce Portal v${serverInfo.version} running on port ${port}`);
  console.log(`Server: ${serverInfo.hostname}`);
  console.log(`Health check: http://localhost:${port}/health`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});
