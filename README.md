# AI Smart Expense Tracker Web App
An industry-oriented, full-stack personal finance and budget tracking solution engineered using the MERN stack (MongoDB, Express.js, React.js, Node.js) and Tailwind CSS. This system handles real-time financial tracking, multi-category budgeting limits, and dynamic analytics through aggregate database pipelines.

---

## 📸 Application Interface Preview

### 1. Account Creation Terminal (`register.png`)
![Account Creation Terminal](./docs/register.png)
*Modern, secure onboarding portal designed with real-time field confirmation and localized primary currency configuration selectors.*

### 2. User Authentication Terminal (`login.png`)
![User Authentication Terminal](./docs/login.png)
*Secure user sign-in workspace featuring automatic authorization interceptors and direct JSON Web Token session generation.*

### 3. Primary Analytical Dashboard Hub (`dashboard.png`)
![Primary Analytical Dashboard Hub](./docs/dashboard.png)
*Consolidated desktop execution layout showcasing responsive Recharts SVG data visualizers, financial KPI summary cards, manual ledger transaction data capture components, and reactive amber category budget threshold warning alerts.*

---

## 🚀 Key Architectural Highlights
- **No Prisma / Clean Mongoose Implementations**: Built natively with Mongoose Schemas, avoiding third-party ORM overhead and optimizing query execution speeds.
- **On-the-Fly Analytics Data Crunching**: Features a single-pass backend aggregation controller that processes net balance calculations and categorical breakdowns directly on database requests.
- **Automated Budget Guardrail Signals**: Programmed with threshold alerts that compare live expenses against user-defined category limits to instantly throw reactive UI warning notifications.

---

## 🛠️ Technical Ecosystem

### Frontend (Client Tier)
- **Library**: React.js (Vite Core Engine)
- **Styling Layout**: Tailwind CSS Engine
- **Data Visualization**: Recharts (Responsive SVG Pie and Bar components)
- **Icons Resource**: Lucide React
- **Network Client**: Axios (configured with automated JWT payload injectors)

### Backend (Server Tier)
- **Runtime Environment**: Node.js
- **Web Framework**: Express.js
- **Session Authentication**: JSON Web Tokens (JWT) + BcryptJS Password Hashing
- **Logger Utility**: Morgan HTTP Request Tracker
- **CORS Utility**: Cross-Origin Resource Sharing security mapping

### Database (Data Store Tier)
- **Database Engine**: MongoDB Atlas (Cloud Cluster Instance)
- **Object Modeling**: Mongoose ODM

---

## 📁 Repository Directory Layout

```text
AI-Smart-Expense-Tracker/
│
├── docs/                       # Project Documentation Assets (register.png, login.png, dashboard.png)
│
├── client/                     # Frontend View Application
│   ├── src/
│   │   ├── components/        # Modular Form and Grid Elements
│   │   │   ├── BudgetForm.jsx
│   │   │   └── TransactionForm.jsx
│   │   ├── pages/             # Layout View Interface Files
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── services/          # HTTP Client Utilities
│   │   │   └── api.js
│   │   ├── App.jsx            # Protected Routing Engine Base
│   │   └── index.css          # Tailwind CSS Main Style Sheet
│   └── package.json
│
├── server/                     # Backend API Core
│   ├── config/                # Database Server Configuration Files
│   │   └── db.js
│   ├── models/                # Mongoose Database Data Models
│   │   ├── Budget.js
│   │   ├── Transaction.js
│   │   └── User.js
│   ├── controllers/           # Functional Core API Logic Managers
│   │   ├── authController.js
│   │   ├── budgetController.js
│   │   ├── dashboardController.js
│   │   └── transactionController.js
│   ├── middleware/            # Security Middleware Route Guards
│   │   └── authMiddleware.js
│   ├── routes/                # Express Endpoint Path Routers
│   │   ├── authRoutes.js
│   │   ├── budgetRoutes.js
│   │   ├── dashboardRoutes.js
│   │   └── transactionRoutes.js
│   ├── index.js               # Entry Point Bootstrapper Script
│   └── package.json
│
├── .gitignore                 # Secure File Blacklist System
└── README.md                  # System Documentation Profile
```

---

## 📡 REST API Endpoint Contracts

### 🔒 User Authentication Paths (`/api/auth`)


| Method | Endpoint | Access | Request Body Payload |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Public | `{ name, email, password, currency }` |
| `POST` | `/login` | Public | `{ email, password }` |

### 💸 Financial Ledger Paths (`/api/transactions`)


| Method | Endpoint | Access | Authorization Header Requirement |
| :--- | :--- | :--- | :--- |
| `POST` | `/` | Private | `Bearer <JWT_Access_Token>` |
| `GET` | `/` | Private | `Bearer <JWT_Access_Token>` |
| `DELETE`| `/:id` | Private | `Bearer <JWT_Access_Token>` |

### 📊 Budget Target Management Paths (`/api/budgets`)


| Method | Endpoint | Access | Authorization Header Requirement |
| :--- | :--- | :--- | :--- |
| `POST` | `/` | Private | `Bearer <JWT_Access_Token>` |
| `GET` | `/` | Private | `Bearer <JWT_Access_Token>` |

### 📈 Metrics Compilation Paths (`/api/dashboard`)


| Method | Endpoint | Access | Authorization Header Requirement |
| :--- | :--- | :--- | :--- |
| `GET` | `/summary` | Private | `Bearer <JWT_Access_Token>` |

---

## 🏃 Setup and Execution Playbook

### 1. Environment Configurations
Create a `.env` configuration file inside your `server/` root folder and declare these runtime keys:
```ini
PORT=5000
MONGODB_URI=your_mongodb_srv_or_standard_connection_string
JWT_SECRET=your_custom_secure_secret_hash_string
```

### 2. Launching the Backend REST Server
Open a terminal workspace, move into the server folder, and boot the hot-reloading development process:
```bash
cd server
npm install
npm run dev
```

### 3. Launching the Frontend Client App
Open a separate terminal workspace, move into the client folder, and start the development engine:
```bash
cd client
npm install
npm run dev
```
Open your browser workspace and navigate to `http://localhost:5173`.
