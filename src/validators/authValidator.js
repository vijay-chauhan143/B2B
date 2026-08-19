const { check, validationResult } = require('express-validator');

exports.registerValidator = [
  check('name').trim().notEmpty().withMessage('Name is required'),
  check('email').isEmail().withMessage('Valid email is required'),
  check('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  (req, res, next) => {
    const errs = validationResult(req);
    if (!errs.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errs.array().map(e => ({ field: e.param, message: e.msg })),
      });
    }
    next();
  },
];

exports.loginValidator = [
  check('email').isEmail().withMessage('Valid email is required'),
  check('password').notEmpty().withMessage('Password is required'),
  (req, res, next) => {
    const errs = validationResult(req);
    if (!errs.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errs.array().map(e => ({ field: e.param, message: e.msg })),
      });
    }
    next();
  },
];
