const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  // General API proxy (optionally use /api)
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:5000',
      changeOrigin: true,
      pathRewrite: {
        '^/api': '',
      },
    })
  );

  // Directly proxy all backend endpoints used
  app.use(
    [
      '/countries',
      '/login', 
      '/register',
      '/statistics',
      '/recommendations',
      '/predict',
      '/set_interests',
      '/user',
      '/analytics'
    ],
    createProxyMiddleware({
      target: 'http://localhost:5000',
      changeOrigin: true,
    })
  );
};