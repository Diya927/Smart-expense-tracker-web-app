const express = require('express');
const router = express.Router();
const { setBudget, getBudgets, deleteBudget } = require('../controllers/budgetController');
const { protect } = require('../middleware/authMiddleware');

// Lock down all budget configurations behind authentication
router.use(protect);

router.route('/')
    .post(setBudget)
    .get(getBudgets);

router.route('/:id')
    .delete(deleteBudget);

module.exports = router;