const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    amount: {
        type: Number,
        required: [true, 'Please add a positive or negative amount']
    },
    currency: {
        type: String,
        default: 'INR',
        uppercase: true,
        trim: true
    },
    amountBase: {
        type: Number,
        required: true // Automatically computed equivalent value in user's home currency
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Please specify a category'],
        enum: ['Food', 'Rent', 'Travel', 'Shopping', 'Bills', 'Education', 'Salary', 'Freelance', 'Investments', 'Other'] // Directly uses your simulation categories
    },
    type: {
        type: String,
        required: true,
        enum: ['income', 'expense']
    },
    date: {
        type: Date,
        required: [true, 'Please pick a transaction date'],
        default: Date.now
    },
    source: {
        type: String,
        enum: ['manual', 'csv', 'ocr'],
        default: 'manual'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Transaction', TransactionSchema);