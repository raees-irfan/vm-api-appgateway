module.exports = {
    apps: [{
        name: 'simple-api',
        script: 'server.js',
        env_production: {
            NODE_ENV: 'production',
            PORT: 8080
        }
    }]
};