const express = require('express');
const os = require('os');
const app = express();
const PORT = 8080;
const hostname = os.hostname();

// Route 1: Health check (for App Gateway probe)
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        server: hostname,
        time: new Date().toISOString()
    });
});

// Route 2: Main API (for /api/* routing test)
app.get('/api', (req, res) => {
    res.json({
        message: 'API is working',
        server: hostname,
        path: req.url
    });
});

// Route 3: Root (default)
app.get('/', (req, res) => {
    res.json({
        message: 'Hello from ' + hostname,
        server: hostname
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Routes: /health, /api, /`);
});