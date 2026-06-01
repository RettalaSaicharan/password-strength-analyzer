const { body, validationResult } = require('express-validator');

/**
 * Middleware helper to format express-validator errors.
 */
function validateResults(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation Error',
      details: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
}

/**
 * Validation rules for signup endpoint.
 */
const validateSignup = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .isLength({ min: 3, max: 20 }).withMessage('Username must be between 3 and 20 characters')
    .matches(/^[a-zA-Z0-9_]+$/).withMessage('Username can only contain letters, numbers, and underscores'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  validateResults
];

/**
 * Validation rules for login endpoint.
 */
const validateLogin = [
  body('username').trim().notEmpty().withMessage('Username is required'),
  body('password').notEmpty().withMessage('Password is required'),
  validateResults
];

/**
 * Validation rules for password analysis endpoint.
 */
const validateAnalysis = [
  body('password')
    .exists().withMessage('Password parameter is required')
    .isString().withMessage('Password must be a string'),
  body('userId')
    .optional()
    .isString().withMessage('UserId must be a string'),
  validateResults
];

/**
 * Validation rules for saving password history.
 */
const validateHistorySave = [
  body('password')
    .notEmpty().withMessage('Password is required')
    .isString().withMessage('Password must be a string'),
  body('userId')
    .trim()
    .notEmpty().withMessage('UserId is required')
    .isString().withMessage('UserId must be a string'),
  validateResults
];

module.exports = {
  validateSignup,
  validateLogin,
  validateAnalysis,
  validateHistorySave
};
