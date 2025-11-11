// middleware/authorize.js
const jwt = require('jsonwebtoken');
const { secret } = require('../config/jwt');

module.exports = function(requiredRole) {
  return (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) return res.status(401).json({ message: 'Access denied. No token provided.' });

    try {
      const decoded = jwt.verify(token, secret);
      req.user = decoded;

      if (requiredRole && req.user.role !== requiredRole) {
        return res.status(403).json({ message: 'Forbidden: Insufficient privileges.' });
      }
      next();
    } catch (err) {
      res.status(400).json({ message: 'Invalid token.' });
    }
  };
};
