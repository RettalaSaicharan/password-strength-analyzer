const { dbHelper } = require('../config/db');
const crypto = require('crypto');

/**
 * Computes SHA-256 hash of a password.
 * SHA-256 is used here specifically for fast and deterministic uniqueness checks
 * across user history.
 */
function hashSHA256(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

/**
 * Saves a password's SHA-256 hash into history for a user.
 */
async function savePasswordHash(userId, password) {
  const hash = hashSHA256(password);
  
  // Insert hash into history
  const sql = `
    INSERT INTO password_history (user_id, password_hash)
    VALUES (?, ?)
  `;
  return await dbHelper.run(sql, [userId, hash]);
}

/**
 * Checks if a password has ever been used before by this user.
 */
async function isPasswordReused(userId, password) {
  const hash = hashSHA256(password);
  const sql = `
    SELECT id, created_at FROM password_history
    WHERE user_id = ? AND password_hash = ?
    LIMIT 1
  `;
  const match = await dbHelper.get(sql, [userId, hash]);
  return match || null;
}

/**
 * Checks if a password matches one of the last N passwords used by this user.
 * Returns true if the password matches any of the last N.
 */
async function isReusedInLastN(userId, password, N = 5) {
  const hash = hashSHA256(password);
  
  // Get the last N password hashes for this user
  const sql = `
    SELECT password_hash FROM password_history
    WHERE user_id = ?
    ORDER BY created_at DESC
    LIMIT ?
  `;
  
  const history = await dbHelper.all(sql, [userId, N]);
  return history.some(record => record.password_hash === hash);
}

/**
 * Retrieves the full password history for a user, including age analysis.
 */
async function getHistory(userId) {
  const sql = `
    SELECT id, password_hash, created_at FROM password_history
    WHERE user_id = ?
    ORDER BY created_at DESC
  `;
  const rows = await dbHelper.all(sql, [userId]);
  
  return rows.map(row => {
    const createdAtDate = new Date(row.created_at + 'Z'); // SQLite defaults to UTC
    const ageInSeconds = Math.max(0, Math.floor((new Date() - createdAtDate) / 1000));
    
    return {
      id: row.id,
      passwordHash: row.password_hash,
      createdAt: row.created_at,
      ageDisplay: formatAge(ageInSeconds)
    };
  });
}

function formatAge(seconds) {
  if (seconds < 10) return 'Just now';
  if (seconds < 60) return `${seconds} seconds ago`;
  
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
}

module.exports = {
  hashSHA256,
  savePasswordHash,
  isPasswordReused,
  isReusedInLastN,
  getHistory
};
