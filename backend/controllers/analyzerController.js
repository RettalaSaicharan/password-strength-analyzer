const checkService = require('../services/checkService');
const entropyService = require('../services/entropyService');
const suggestionService = require('../services/suggestionService');
const passwordHistoryModel = require('../models/passwordHistoryModel');

/**
 * Endpoint to analyze a password.
 * POST /api/analyze
 */
async function analyzePassword(req, res, next) {
  try {
    const { password, userId = 'guest' } = req.body;

    if (password === undefined) {
      return res.status(400).json({ error: 'Password is required' });
    }

    // 1. Run structural & dictionary checks
    const checkResults = checkService.runAllChecks(password);

    // 2. Run entropy calculations
    const entropyResults = entropyService.calculateEntropy(password);
    const crackTimes = entropyService.estimateCrackTime(entropyResults.entropy);
    const score = entropyService.calculateScore(password, checkResults.checks);
    const strengthCategory = entropyService.getStrengthCategory(entropyResults.entropy, password.length);

    // 3. Generate secure suggestions
    const suggestions = suggestionService.getSuggestions(password);

    // 4. Check password history reuse
    let isReused = false;
    let reusedAt = null;
    let violatesLastN = false;

    if (userId && password) {
      const reuseCheck = await passwordHistoryModel.isPasswordReused(userId, password);
      if (reuseCheck) {
        isReused = true;
        reusedAt = reuseCheck.created_at;
      }
      violatesLastN = await passwordHistoryModel.isReusedInLastN(userId, password, 5);
    }

    return res.json({
      passwordLength: password.length,
      score,
      strengthCategory,
      entropy: entropyResults.entropy,
      complexityBreakdown: entropyResults.breakdown,
      crackTimes,
      checks: checkResults.checks,
      recommendations: checkResults.recommendations,
      suggestions,
      historyStatus: {
        isReused,
        reusedAt,
        violatesLast5: violatesLastN,
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Endpoint to save a password to history.
 * POST /api/history/save
 */
async function saveToHistory(req, res, next) {
  try {
    const { password, userId = 'guest' } = req.body;

    if (!password) {
      return res.status(400).json({ error: 'Password is required' });
    }

    // Enforce "prevent reuse of last 5 passwords"
    const violatesLast5 = await passwordHistoryModel.isReusedInLastN(userId, password, 5);
    if (violatesLast5) {
      return res.status(400).json({
        error: 'Password reuse blocked',
        message: 'This password is too similar to one of your last 5 passwords. Please select a unique password.'
      });
    }

    // Save SHA-256 hash to database
    await passwordHistoryModel.savePasswordHash(userId, password);

    return res.status(201).json({
      success: true,
      message: 'Password hash recorded successfully.'
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Endpoint to fetch password history for a user.
 * GET /api/history/:userId
 */
async function getPasswordHistory(req, res, next) {
  try {
    const { userId } = req.params;
    const history = await passwordHistoryModel.getHistory(userId);

    return res.json({
      userId,
      history
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  analyzePassword,
  saveToHistory,
  getPasswordHistory
};
