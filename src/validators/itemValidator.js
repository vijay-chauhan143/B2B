const { check, validationResult } = require('express-validator');

exports.createItemValidator = [
  check('title').trim().notEmpty().withMessage('Title is required'),
  check('category').trim().notEmpty().withMessage('Category is required'),
  check('areaCode').trim().notEmpty().withMessage('Area code is required'),
  check('price').isNumeric().withMessage('Price must be a valid number'),
  check('status').optional().isIn(['Available', 'Pending', 'Sold', 'Inactive']).withMessage('Invalid status'),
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
