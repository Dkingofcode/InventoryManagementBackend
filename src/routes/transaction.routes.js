const express = require('express');
const { body } = require('express-validator');
const transactionController = require('../controllers/transaction.controller');
const authMiddleware = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware.authenticate);

/**
 * @route   GET /api/transactions
 * @desc    Get all transactions with filtering
 * @access  Protected
 */
router.get('/', transactionController.getAllTransactions);

/**
 * @route   GET /api/transactions/statistics
 * @desc    Get transaction statistics
 * @access  Protected
 */
router.get('/statistics', transactionController.getStatistics);

/**
 * @route   GET /api/transactions/:id
 * @desc    Get single transaction
 * @access  Protected
 */
router.get('/:id', transactionController.getTransactionById);

/**
 * @route   POST /api/transactions/stock-in
 * @desc    Add stock (stock in)
 * @access  Protected (Staff/Manager/Admin)
 */
router.post(
  '/stock-in',
  authMiddleware.authorize('admin', 'manager', 'staff'),
  [
    body('itemId').notEmpty().withMessage('Item ID is required'),
    body('quantity')
      .isInt({ min: 1 })
      .withMessage('Quantity must be a positive integer'),
    body('unitPrice')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Unit price must be a positive number'),
    body('notes').optional().trim(),
    body('referenceNumber').optional().trim(),
    validate,
  ],
  transactionController.stockIn
);

/**
 * @route   POST /api/transactions/stock-out
 * @desc    Remove stock (stock out)
 * @access  Protected (Staff/Manager/Admin)
 */
router.post(
  '/stock-out',
  authMiddleware.authorize('admin', 'manager', 'staff'),
  [
    body('itemId').notEmpty().withMessage('Item ID is required'),
    body('quantity')
      .isInt({ min: 1 })
      .withMessage('Quantity must be a positive integer'),
    body('unitPrice')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Unit price must be a positive number'),
    body('notes').optional().trim(),
    body('referenceNumber').optional().trim(),
    validate,
  ],
  transactionController.stockOut
);

/**
 * @route   POST /api/transactions/adjust
 * @desc    Adjust stock (corrections)
 * @access  Protected (Manager/Admin)
 */
router.post(
  '/adjust',
  authMiddleware.authorize('admin', 'manager'),
  [
    body('itemId').notEmpty().withMessage('Item ID is required'),
    body('newQuantity')
      .isInt({ min: 0 })
      .withMessage('New quantity must be a non-negative integer'),
    body('notes').optional().trim(),
    body('referenceNumber').optional().trim(),
    validate,
  ],
  transactionController.adjustStock
);

module.exports = router;