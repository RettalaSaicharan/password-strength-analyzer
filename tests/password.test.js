const request = require('supertest');
const checkService = require('../backend/services/checkService');
const entropyService = require('../backend/services/entropyService');
const server = require('../backend/server');
const { dbHelper } = require('../backend/config/db');

describe('Password Security Services Unit Tests', () => {
  
  describe('Entropy Calculation Service', () => {
    test('Should return 0 entropy for empty string', () => {
      const result = entropyService.calculateEntropy('');
      expect(result.entropy).toBe(0);
    });

    test('Should calculate correct pool size for complexity subsets', () => {
      // Lowercase only (26 characters)
      const resLower = entropyService.calculateEntropy('abcd');
      expect(resLower.poolSize).toBe(26);

      // Lowercase + uppercase (52 characters)
      const resMixCase = entropyService.calculateEntropy('abCD');
      expect(resMixCase.poolSize).toBe(52);

      // Lowercase + uppercase + numbers (62 characters)
      const resNumbers = entropyService.calculateEntropy('abCD12');
      expect(resNumbers.poolSize).toBe(62);

      // Lowercase + uppercase + numbers + symbols (95 characters)
      const resSymbols = entropyService.calculateEntropy('abCD12!#');
      expect(resSymbols.poolSize).toBe(95);
    });

    test('Should compute matching Shannon entropy bits', () => {
      // length = 8, pool size = 26 (lowercase only)
      // H = 8 * log2(26) = 8 * 4.7004 = 37.60 bits
      const res = entropyService.calculateEntropy('abcdefgh');
      expect(res.entropy).toBeCloseTo(37.60, 1);
    });

    test('Should assign appropriate strength classifications', () => {
      expect(entropyService.getStrengthCategory(15, 4)).toBe('Very Weak');
      expect(entropyService.getStrengthCategory(35, 8)).toBe('Weak');
      expect(entropyService.getStrengthCategory(50, 10)).toBe('Moderate');
      expect(entropyService.getStrengthCategory(75, 12)).toBe('Strong');
      expect(entropyService.getStrengthCategory(95, 16)).toBe('Very Strong');
    });
  });

  describe('Static Checklist Services', () => {
    test('Should detect common passwords', () => {
      expect(checkService.isCommonPassword('123456')).toBe(true);
      expect(checkService.isCommonPassword('password')).toBe(true);
      expect(checkService.isCommonPassword('UniqueSecureP@ss123!')).toBe(false);
    });

    test('Should detect dictionary words', () => {
      expect(checkService.isDictionaryWord('mountain')).toBe(true);
      expect(checkService.isDictionaryWord('mountain123')).toBe(true);
      expect(checkService.isDictionaryWord('xyzqrs')).toBe(false);
    });

    test('Should detect sequential sequences', () => {
      expect(checkService.hasSequentialPatterns('123456')).toBe(true);
      expect(checkService.hasSequentialPatterns('abcdef')).toBe(true);
      expect(checkService.hasSequentialPatterns('fedcba')).toBe(true);
      expect(checkService.hasSequentialPatterns('a1b2c3d4')).toBe(false);
    });

    test('Should detect character repetitions', () => {
      expect(checkService.hasRepeatedCharacters('aaaa')).toBe(true);
      expect(checkService.hasRepeatedCharacters('111111')).toBe(true);
      expect(checkService.hasRepeatedCharacters('aabaa')).toBe(false);
    });

    test('Should detect spatial keyboard patterns', () => {
      expect(checkService.hasKeyboardPatterns('qwerty')).toBe(true);
      expect(checkService.hasKeyboardPatterns('asdfgh')).toBe(true);
      expect(checkService.hasKeyboardPatterns('zxcv')).toBe(true);
      expect(checkService.hasKeyboardPatterns('qazwsx')).toBe(false);
    });
  });
});

describe('Express API Integration Tests', () => {
  let mockUserId;

  beforeAll(async () => {
    mockUserId = 'test-user-' + Math.random().toString(36).substring(7);
  });

  afterAll(async () => {
    // Clean up connections
    await dbHelper.close();
    server.close();
  });

  test('POST /api/analyze - should successfully evaluate password metrics', async () => {
    const res = await request(server)
      .post('/api/analyze')
      .send({ password: 'password123', userId: mockUserId });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('score');
    expect(res.body).toHaveProperty('entropy');
    expect(res.body).toHaveProperty('strengthCategory');
    expect(res.body.checks.isCommon).toBe(true);
  });

  test('POST /api/history/save - should save hash in SQLite database history', async () => {
    const saveRes = await request(server)
      .post('/api/history/save')
      .send({ password: 'SuperSecretTestPassword123!', userId: mockUserId });

    expect(saveRes.statusCode).toBe(201);
    expect(saveRes.body.success).toBe(true);
  });

  test('POST /api/history/save - should block password if reused in the last 5 saves', async () => {
    // Save first time
    await request(server)
      .post('/api/history/save')
      .send({ password: 'RepeatedPasswordCheck1', userId: mockUserId });

    // Try to save again immediately (violates last 5 rule)
    const blockRes = await request(server)
      .post('/api/history/save')
      .send({ password: 'RepeatedPasswordCheck1', userId: mockUserId });

    expect(blockRes.statusCode).toBe(400);
    expect(blockRes.body.error).toBe('Password reuse blocked');
  });

  test('GET /api/history/:userId - should fetch user specific password history records', async () => {
    const historyRes = await request(server)
      .get(`/api/history/${mockUserId}`);

    expect(historyRes.statusCode).toBe(200);
    expect(historyRes.body.userId).toBe(mockUserId);
    expect(Array.isArray(historyRes.body.history)).toBe(true);
    expect(historyRes.body.history.length).toBeGreaterThan(0);
    expect(historyRes.body.history[0]).toHaveProperty('passwordHash');
    expect(historyRes.body.history[0]).toHaveProperty('ageDisplay');
  });
});
