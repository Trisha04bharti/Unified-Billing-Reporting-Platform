// services/authService.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { secret, expiresIn } = require('../config/jwt');
const User = require('../models/User');

exports.hashPassword = password => bcrypt.hash(password, 10);

exports.comparePassword = (input, hash) => bcrypt.compare(input, hash);

exports.generateToken = user => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    secret,
    { expiresIn }
  );
};

exports.findUserByEmail = async email => User.findOne({ email });
