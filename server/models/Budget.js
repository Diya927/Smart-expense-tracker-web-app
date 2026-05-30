const mongoose = require('mongoose');

const BudgetSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    category: {
        type: String,
        required: [true, 'Please specify a category for this budget limit'],
        enum: ['Food', 'Rent', 'Travel', 'Shopping', 'Bills', 'Education', 'Other']
    },
    amount: {
        type: Number,
        required: [true, 'Please set a maximum budget amount limit']
    },
    period: {
        type: String,
        enum: ['monthly', 'weekly'],
        default: 'monthly'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Ensure a user can only create one budget cap record per category to eliminate duplicates
BudgetSchema.index({ user: 1, category: 1 }, { unique: true });

module.exports = mongoose.model('Budget', BudgetSchema);