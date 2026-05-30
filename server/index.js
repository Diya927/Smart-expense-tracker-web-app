// Load environment variables from config
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');

// Import Route Files
const authRoutes = require('./routes/authRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const budgetRoutes = require('./routes/budgetRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
// Initialize express web application
const app = express();

// Establish safe MongoDB connection
connectDB();

// Global Middlewares
app.use(cors()); // Allow cross-origin requests from frontend client
app.use(express.json()); // Body parser middleware for handling incoming JSON data
if (process.env.NODE_ENV !== 'production') {
    app.use(morgan('dev')); // HTTP request logging development tool
}

// Baseline Check Route
app.get('/', (req, res) => {
    res.json({ message: "Smart Expense Tracker REST API operational" });
});

// Mount API Route Handlers
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/budgets', budgetRoutes);
app.use('/api/dashboard', dashboardRoutes);
// Configure server production port listener
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server execution initialized on port ${PORT}`);
});