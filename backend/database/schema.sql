-- Database schema for Password Strength Analyzer

-- Table to store SHA-256 hashes of previously used passwords.
-- This ensures we do not store plaintext passwords while tracking history.
CREATE TABLE IF NOT EXISTS password_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Optional table to mock or handle user accounts.
-- Useful for demonstrating standard user authentication alongside password check.
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL, -- This stores the bcrypt hash for authentication
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
