import { body, validationResult } from 'express-validator';

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      error: 'Validation Error',
      details: errors.array().map(e => ({ field: e.param, message: e.msg }))
    });
  }
  next();
};

// Validation rules
export const validateLogin = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

export const validateRegister = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('name').notEmpty().withMessage('Name is required'),
  body('role').isIn(['admin', 'vendor', 'employee']).withMessage('Invalid role')
];

export const validateClient = [
  body('name').notEmpty().withMessage('Client name is required'),
  body('contactEmail').isEmail().withMessage('Valid email is required')
];

export const validateVendor = [
  body('name').notEmpty().withMessage('Vendor name is required'),
  body('clientId').notEmpty().withMessage('Client is required'),
  body('billingModel').isIn(['package', 'trip', 'hybrid']).withMessage('Invalid billing model')
];

export const validateEmployee = [
  body('name').notEmpty().withMessage('Employee name is required'),
  body('employeeCode').notEmpty().withMessage('Employee code is required'),
  body('clientId').notEmpty().withMessage('Client is required')
];

export const validateTrip = [
  body('clientId').notEmpty().withMessage('Client is required'),
  body('vendorId').notEmpty().withMessage('Vendor is required'),
  body('employeeId').notEmpty().withMessage('Employee is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('distance').isFloat({ min: 0 }).withMessage('Distance must be positive number')
];
