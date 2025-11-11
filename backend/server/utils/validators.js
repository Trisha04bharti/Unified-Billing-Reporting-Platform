// utils/validators.js

exports.isEmail = email =>
    /^\S+@\S+\.\S+$/.test(email);
  
  exports.isNonEmptyString = str =>
    typeof str === 'string' && str.trim().length > 0;
  
  exports.isValidObjectId = id =>
    /^[0-9a-fA-F]{24}$/.test(id);
  