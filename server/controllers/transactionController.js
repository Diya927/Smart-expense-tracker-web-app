const Transaction = require('../models/Transaction');

// @desc    Create a new transaction (Income or Expense)
// @route   POST /api/transactions
// @access  Private
const addTransaction = async (req, res) => {
    try {
        const { amount, currency, description, category, type, date, source } = req.body;

        // 1. Validation checks
        if (!amount || !description || !category || !type) {
            return res.status(400).json({ error: 'Please include amount, description, category, and type' });
        }

        // 2. Simple automatic base conversion calculation
        // For a student project, if the currency matches the user's home profile, it's 1:1.
        // Otherwise, it computes a mock conversion or treats it directly. 
        // We will fallback to the exact amount value for baseline accuracy.
        const amountBase = amount; 

        // 3. Create the document referencing the authenticated user's ID
        const transaction = await Transaction.create({
            user: req.user._id,
            amount,
            currency: currency || req.user.currency || 'INR',
            amountBase,
            description,
            category,
            type,
            date: date || new Date(),
            source: source || 'manual'
        });

        return res.status(201).json(transaction);
    } catch (error) {
        console.error('Error adding transaction:', error.message);
        return res.status(500).json({ error: 'Server error while adding transaction' });
    }
};

// @desc    Get all transactions for the logged-in user (with filtering)
// @route   GET /api/transactions
// @access  Private
const getTransactions = async (req, res) => {
    try {
        // Build a dynamic query object tied securely to the logged-in user
        const query = { user: req.user._id };

        // Optional filtering by type (income/expense) or category if passed via frontend parameters
        if (req.query.type) query.type = req.query.type;
        if (req.query.category) query.category = req.query.category;

        // Fetch transactions from oldest to newest or sorted by latest date
        const transactions = await Transaction.find(query).sort({ date: -1 });

        return res.status(200).json(transactions);
    } catch (error) {
        console.error('Error fetching transactions:', error.message);
        return res.status(500).json({ error: 'Server error while fetching transactions' });
    }
};

// @desc    Update a specific transaction
// @route   PUT /api/transactions/:id
// @access  Private
const updateTransaction = async (req, res) => {
    try {
        let transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ error: 'Transaction record not found' });
        }

        // Security Check: Make sure the transaction belongs to the logged-in user
        if (transaction.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ error: 'User not authorized to update this entry' });
        }

        // Update values dynamically
        if (req.body.amount) req.body.amountBase = req.body.amount; // maintain base currency syncing

        transaction = await Transaction.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        return res.status(200).json(transaction);
    } catch (error) {
        console.error('Error updating transaction:', error.message);
        return res.status(500).json({ error: 'Server error while updating transaction' });
    }
};

// @desc    Delete a transaction
// @route   DELETE /api/transactions/:id
// @access  Private
const deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ error: 'Transaction record not found' });
        }

        // Security Check: Make sure the transaction belongs to the logged-in user
        if (transaction.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ error: 'User not authorized to delete this entry' });
        }

        await transaction.deleteOne();

        return res.status(200).json({ success: true, message: 'Transaction removed successfully' });
    } catch (error) {
        console.error('Error deleting transaction:', error.message);
        return res.status(500).json({ error: 'Server error while deleting transaction' });
    }
};

module.exports = {
    addTransaction,
    getTransactions,
    updateTransaction,
    deleteTransaction
};