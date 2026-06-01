const express = require('express');
const router = express.Router();
const analyzerController = require('../controllers/analyzerController');
const { validateAnalysis, validateHistorySave } = require('../middleware/validator');

// Route to evaluate password strength
router.post('/analyze', validateAnalysis, analyzerController.analyzePassword);

// Route to record password in history
router.post('/history/save', validateHistorySave, analyzerController.saveToHistory);

// Route to fetch password history for a specific user
router.get('/history/:userId', analyzerController.getPasswordHistory);

module.exports = router;
