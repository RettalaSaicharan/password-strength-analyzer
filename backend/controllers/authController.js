const bcrypt = require('bcrypt');
const crypto = require('crypto');
const { dbHelper } = require('../config/db');

const SALT_ROUNDS = 10;

/**
 * Handles user registration.
 * Hashes the user password using bcrypt.
 * POST /api/auth/signup
 */
async function signup(req, res, next) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Check if user already exists (SQL injection prevention: parameterized queries)
    const existingUser = await dbHelper.get('SELECT id FROM users WHERE username = ?', [username]);
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    // Hash password with bcrypt (Never store plaintext passwords!)
    const bcryptHash = await bcrypt.hash(password, SALT_ROUNDS);
    const userId = crypto.randomUUID();

    // Insert user into the database
    await dbHelper.run(
      'INSERT INTO users (id, username, password_hash) VALUES (?, ?, ?)',
      [userId, username, bcryptHash]
    );

    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: { id: userId, username }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Handles user login.
 * Compares passwords using bcrypt.compare.
 * POST /api/auth/login
 */
async function login(req, res, next) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Fetch user from DB (parameterized query)
    const user = await dbHelper.get('SELECT * FROM users WHERE username = ?', [username]);
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    // Verify bcrypt hash
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    return res.json({
      success: true,
      message: 'Login successful',
      user: { id: user.id, username: user.username }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Lists all registered users (for easy switching in testing).
 * GET /api/auth/users
 */
async function getUsers(req, res, next) {
  try {
    const users = await dbHelper.all('SELECT id, username, created_at FROM users');
    return res.json({ users });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  signup,
  login,
  getUsers
};
