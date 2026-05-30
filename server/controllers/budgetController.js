const Budget = require('../models/Budget');

// @desc    Set or update a budget limit for a category
// @route   POST /api/budgets
// @access  Private
const setBudget = async (req, res) => {
    try {
        const { category, amount, period } = req.body;

        if (!category || !amount) {
            return res.status(400).json({ error: 'Please provide both category and amount limit' });
        }

        // Upsert logic: If a budget rule for this user + category already exists, update it. Otherwise, create a new one.
        const budget = await Budget.findOneAndUpdate(
            { user: req.user._id, category },
            { amount, period: period || 'monthly' },
            { new: true, upsert: true, runValidators: true }
        );

        return res.status(200).json(budget);
    } catch (error) {
        console.error('Error setting budget:', error.message);
        return res.status(500).json({ error: 'Server error while setting budget limit' });
    }
};

// @desc    Get all budget limits configured by the logged-in user
// @route   GET /api/budgets
// @access  Private
const getBudgets = async (req, res) => {
    try {
        const budgets = await Budget.find({ user: req.user._id });
        return res.status(200).json(budgets);
    } catch (error) {
        console.error('Error fetching budgets:', error.message);
        return res.status(500).json({ error: 'Server error while fetching budget data' });
    }
};

// @desc    Delete a budget limit rule
// @route   DELETE /api/budgets/:id
// @access  Private
const deleteBudget = async (req, res) => {
    try {
        const budget = await Budget.findById(req.params.id);

        if (!budget) {
            return res.status(404).json({ error: 'Budget limit configuration not found' });
        }

        // Security check
        if (budget.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ error: 'User not authorized to modify this configuration' });
        }

        await budget.deleteOne();
        return res.status(200).json({ success: true, message: 'Budget target configuration removed' });
    } catch (error) {
        console.error('Error deleting budget:', error.message);
        return res.status(500).json({ error: 'Server error while deleting budget target' });
    }
};

module.exports = {
    setBudget,
    getBudgets,
    deleteBudget
};