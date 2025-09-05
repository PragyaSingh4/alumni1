const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// User registration validation
const validateUserRegistration = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('role')
    .isIn(['alumni', 'student', 'faculty'])
    .withMessage('Role must be alumni, student, or faculty'),
  body('graduationYear')
    .optional()
    .isInt({ min: 1950, max: new Date().getFullYear() + 10 })
    .withMessage('Please provide a valid graduation year'),
  body('major')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Major must be between 2 and 100 characters'),
  handleValidationErrors
];

// User login validation
const validateUserLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  handleValidationErrors
];

// Mentorship request validation
const validateMentorshipRequest = [
  body('mentorId')
    .isMongoId()
    .withMessage('Please provide a valid mentor ID'),
  body('message')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Message must be between 10 and 1000 characters'),
  body('goals')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Goals must be between 10 and 500 characters'),
  body('timeline')
    .isIn(['1-2 weeks', '1 month', '2-3 months', '6+ months'])
    .withMessage('Please select a valid timeline'),
  body('preferredMeeting')
    .isIn(['online', 'in-person', 'both'])
    .withMessage('Please select a valid meeting preference'),
  handleValidationErrors
];

// Event creation validation
const validateEventCreation = [
  body('title')
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be between 5 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 20, max: 2000 })
    .withMessage('Description must be between 20 and 2000 characters'),
  body('type')
    .isIn(['Networking', 'Workshop', 'Panel', 'Sports', 'Competition', 'Reunion', 'Conference', 'Social'])
    .withMessage('Please select a valid event type'),
  body('date')
    .isISO8601()
    .withMessage('Please provide a valid date'),
  body('time')
    .trim()
    .isLength({ min: 5, max: 50 })
    .withMessage('Please provide a valid time format'),
  body('location')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Location must be between 5 and 200 characters'),
  body('capacity')
    .isInt({ min: 1, max: 10000 })
    .withMessage('Capacity must be between 1 and 10000'),
  handleValidationErrors
];

// Job posting validation
const validateJobPosting = [
  body('title')
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be between 5 and 100 characters'),
  body('company')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Company name must be between 2 and 100 characters'),
  body('location')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Location must be between 5 and 200 characters'),
  body('type')
    .isIn(['Full-time', 'Part-time', 'Contract', 'Internship'])
    .withMessage('Please select a valid job type'),
  body('experience')
    .isIn(['Entry Level', '1-2 years', '3+ years', '5+ years', 'Senior Level'])
    .withMessage('Please select a valid experience level'),
  body('description')
    .trim()
    .isLength({ min: 50, max: 5000 })
    .withMessage('Description must be between 50 and 5000 characters'),
  handleValidationErrors
];

module.exports = {
  validateUserRegistration,
  validateUserLogin,
  validateMentorshipRequest,
  validateEventCreation,
  validateJobPosting,
  handleValidationErrors
};
