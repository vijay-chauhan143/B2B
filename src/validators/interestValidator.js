const { check, validationResult } = require('express-validator');

exports.createInterestValidator = [
  check('itemId').notEmpty().withMessage('itemId is required'),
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
