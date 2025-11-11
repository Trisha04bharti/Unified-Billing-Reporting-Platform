// config/jwt.js
module.exports = {
    secret: process.env.JWT_SECRET || 'fallbacksecret',
    expiresIn: '1d', // Token lifespan
  };
  