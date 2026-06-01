# ShieldGuard: Password Strength & Security Hub

ShieldGuard is a production-ready, full-stack application designed to analyze password complexity, compute Shannon entropy, and audit credentials against security databases. Built with a React + Tailwind CSS v4 frontend and a Node.js + Express + SQLite backend, it demonstrates secure coding standards, input validation, SQL injection prevention, and password history constraints.

---

## 🚀 Key Features

* **Password Entropy Evaluation**: Shannon entropy calculation $H = L \log_2(R)$ detailing search space resistance in bits.
* **Complexity Audits**: Real-time checks for sequential character runs, character repetition patterns, dictionary terms, and keyboard paths.
* **Crack-Time Benchmarking**: Estimates crack duration against offline GPU rigs, API unthrottled endpoints, and throttled web apps.
* **History Reuse Protection**: Checks if credentials have been used before. Enforces a rule preventing reuse of the last 5 passwords via SHA-256 vault comparisons.
* **Secure Hashing**: Implements bcrypt with work factor 10 for simulated user authentication and deterministic SHA-256 hashing for history audits.
* **Modern Glassmorphic Dashboard**: Dark mode design featuring interactive score meters, custom suggestions, user selectors, and animated sliders.
* **Educational Portal**: Clean interactive documentation tabs explaining cryptographic hashing, salts, entropy math, and brute force vs dictionary attacks.

---

## 🛠️ Tech Stack

### Frontend
* **React.js** (Vite-bundler)
* **Tailwind CSS v4** (Utility-first styling using Vite integration)
* **Axios** (Server requests)
* **Lucide React** (Security dashboard icons)

### Backend
* **Node.js** & **Express.js**
* **SQLite** (`sqlite3` driver)
* **Bcrypt** (Salted user password hashing)
* **Helmet** (Security headers)
* **Express Validator** (Request parameter sanitization)
* **Jest** & **Supertest** (Backend testing suite)

---

## 📁 Project Directory Structure

```
password-strength-analyzer/
├── backend/
│   ├── config/             # DB configuration & helpers
│   ├── controllers/        # Express handlers (analyze, history, auth)
│   ├── database/           # SQLite migrations (schema.sql, db file)
│   ├── middleware/         # validator rules
│   ├── models/             # SQLite DB models (history table SHA-256 checks)
│   ├── routes/             # Router mappings (analyze, auth)
│   ├── services/           # Security services (entropy, suggestions, checks)
│   └── server.js           # Server launch file
├── frontend/
│   ├── src/
│   │   ├── components/     # UI elements (Dashboard, Analytics, Education)
│   │   ├── services/       # Axios API client
│   │   ├── App.jsx         # App router and central state hooks
│   │   ├── index.css       # Tailwind configuration & glass panels
│   │   └── main.jsx        # Mounting point
│   ├── vite.config.js      # Vite compilation and proxy settings
│   └── index.html          # Base page HTML layout
├── docs/                   # API and Security architecture specifications
├── tests/                  # Jest integration & unit test suites
├── package.json            # Root workspace config
└── README.md
```

---

## 💻 Installation & Run Guide

### Prerequisites
* **Node.js** (v16.0.0 or higher)
* **npm** (v8.0.0 or higher)

### Setup Workspaces
1. Clone the repository or navigate to the directory:
   ```bash
   cd password-strength-analyzer
   ```
2. Install all monorepo dependencies (this installs root, backend, and frontend packages concurrently):
   ```bash
   npm run install:all
   ```

### Running Locally
To launch both the Express backend (port 5000) and the React dev server (port 3000) concurrently:
```bash
npm run dev
```
Open your browser and navigate to: `http://localhost:3000`

### Running Test Suites
To run unit and integration tests (tests check services, entropy, static checking arrays, and API routing):
```bash
npm run test
```

---

## 🛡️ Documentation References
* Read the [API Documentation](docs/API.md) to explore requests and parameters.
* Read the [Security Architecture Documentation](docs/SECURITY.md) to study hashing models and query param sanitizations.
