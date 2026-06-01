# ShieldGuard API Documentation

All API requests accept and return JSON payloads. The server runs at `http://localhost:5000` by default.

---

## 1. Password Analysis Endpoints

### 1.1 Analyze Password
Calculates the security metrics, entropy, crack estimates, and performs database checks for a password.

* **URL**: `/api/analyze`
* **Method**: `POST`
* **Headers**: `Content-Type: application/json`
* **Request Body**:
```json
{
  "password": "Password123!",
  "userId": "guest"
}
```
* **Success Response (200 OK)**:
```json
{
  "passwordLength": 12,
  "score": 68,
  "strengthCategory": "Strong",
  "entropy": 79.2,
  "complexityBreakdown": {
    "lowercase": true,
    "uppercase": true,
    "numbers": true,
    "symbols": true
  },
  "crackTimes": {
    "onlineThrottled": "12 years",
    "onlineUnthrottled": "12 hours",
    "offlineFast": "Instant"
  },
  "checks": {
    "isCommon": false,
    "isDictionary": false,
    "hasSequences": false,
    "hasRepeats": false,
    "hasKeyboardPatterns": false
  },
  "recommendations": [],
  "suggestions": [
    {
      "type": "Modified Input",
      "password": "!P@ssw0rd123!45$",
      "description": "..."
    }
  ],
  "historyStatus": {
    "isReused": false,
    "reusedAt": null,
    "violatesLast5": false
  }
}
```

---

## 2. Password History Endpoints

### 2.1 Commit Hash to History
Saves a SHA-256 hash of a password into SQLite history database.

* **URL**: `/api/history/save`
* **Method**: `POST`
* **Headers**: `Content-Type: application/json`
* **Request Body**:
```json
{
  "password": "Password123!",
  "userId": "user-uuid"
}
```
* **Success Response (201 Created)**:
```json
{
  "success": true,
  "message": "Password hash recorded successfully."
}
```
* **Error Response (400 Bad Request - Reuse Violation)**:
```json
{
  "error": "Password reuse blocked",
  "message": "This password is too similar to one of your last 5 passwords. Please select a unique password."
}
```

### 2.2 Get User History List
Retrieves all historical saved password hashes with age tracking for a user.

* **URL**: `/api/history/:userId`
* **Method**: `GET`
* **Success Response (200 OK)**:
```json
{
  "userId": "guest",
  "history": [
    {
      "id": 1,
      "passwordHash": "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3",
      "createdAt": "2026-06-01T10:00:00.000Z",
      "ageDisplay": "5 minutes ago"
    }
  ]
}
```

---

## 3. Simulated Authentication Endpoints

### 3.1 Sign Up / Register User
Registers a new user account. Password stored securely using bcrypt hashing.

* **URL**: `/api/auth/signup`
* **Method**: `POST`
* **Request Body**:
```json
{
  "username": "alice",
  "password": "MySuperSecretPassword!"
}
```
* **Success Response (201 Created)**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "e9351e24-cc81-42ab-87fa-80df4e223ba1",
    "username": "alice"
  }
}
```

### 3.2 Log In User
Authenticates user against bcrypt hash credentials.

* **URL**: `/api/auth/login`
* **Method**: `POST`
* **Request Body**:
```json
{
  "username": "alice",
  "password": "MySuperSecretPassword!"
}
```
* **Success Response (200 OK)**:
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "e9351e24-cc81-42ab-87fa-80df4e223ba1",
    "username": "alice"
  }
}
```

### 3.3 List Users
Utility route to list registered users for quick profile switching during demonstration.

* **URL**: `/api/auth/users`
* **Method**: `GET`
* **Success Response (200 OK)**:
```json
{
  "users": [
    {
      "id": "e9351e24-cc81-42ab-87fa-80df4e223ba1",
      "username": "alice",
      "created_at": "2026-06-01 10:00:00"
    }
  ]
}
```
