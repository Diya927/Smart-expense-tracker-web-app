const express = require('express');
const router = express.Router();
const { 
    addTransaction, 
    getTransactions, 
    updateTransaction, 
    deleteTransaction 
} = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');

// Mount protect middleware across all routes in this file to secure them
router.use(protect);

// Routes mapping for /api/transactions
router.route('/')
    .post(addTransaction)
    .get(getTransactions);

router.route('/:id')
    .put(updateTransaction)
    .delete(deleteTransaction);

module.exports = router;