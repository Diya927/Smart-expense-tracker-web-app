const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');

// @desc    Get complete dashboard financial summaries, category splits, and budget warning checks
// @route   GET /api/dashboard/summary
// @access  Private
const getDashboardSummary = async (req, res) => {
    try {
        const userId = req.user._id;

        // 1. Fetch all transaction logs for the authenticated user
        const transactions = await Transaction.find({ user: userId });

        // 2. Initialize cumulative baseline values
        let totalIncome = 0;
        let totalExpenses = 0;
        const categoryTotals = {};

        // 3. Single-pass calculation for financial summaries and category spending splits
        transactions.forEach(tx => {
            if (tx.type === 'income') {
                totalIncome += tx.amountBase;
            } else if (tx.type === 'expense') {
                totalExpenses += tx.amountBase;
                
                // Aggregate expenses by category
                if (!categoryTotals[tx.category]) {
                    categoryTotals[tx.category] = 0;
                }
                categoryTotals[tx.category] += tx.amountBase;
            }
        });

        const netBalance = totalIncome - totalExpenses;

        // 4. Fetch the user's customized budget limit caps
        const budgets = await Budget.find({ user: userId });

        // 5. Generate dynamic real-time budget alerts matching actual spending against limits
        const budgetAlerts = budgets.map(b => {
            const currentSpent = categoryTotals[b.category] || 0;
            const percentageUsed = b.amount > 0 ? (currentSpent / b.amount) * 100 : 0;
            
            return {
                category: b.category,
                budgetLimit: b.amount,
                actualSpent: currentSpent,
                percentageUsed: Math.round(percentageUsed),
                isOverBudget: currentSpent > b.amount
            };
        });

        // 6. Return a payload perfectly structured for Chart.js / Recharts components
        return res.status(200).json({
            summary: {
                totalIncome,
                totalExpenses,
                netBalance
            },
            categorySplits: Object.keys(categoryTotals).map(cat => ({
                category: cat,
                amount: categoryTotals[cat]
            })),
            budgetAlerts
        });

    } catch (error) {
        console.error('Dashboard analytical processing failure:', error.message);
        return res.status(500).json({ error: 'Server analytical aggregation error' });
    }
};

module.exports = {
    getDashboardSummary
};