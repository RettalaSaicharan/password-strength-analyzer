const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateSignup, validateLogin } = require('../middleware/validator');

// Register endpoint
router.post('/signup', validateSignup, authController.signup);

// Login endpoint
router.post('/login', validateLogin, authController.login);

// Helper to list all users (useful for user switching in dashboard)
router.get('/users', authController.getUsers);

module.exports = router;
