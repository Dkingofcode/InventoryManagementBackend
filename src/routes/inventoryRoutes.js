const express = require('express');
const { body, query } = require('express-validator');
const inventoryController = require('../controllers/inventory.controller');
const authMiddleware = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware.authenticate);

/**
 * @route   GET /api/inventory
 * @desc    Get all inventory items with filtering
 * @access  Protected
 */
router.get('/', inventoryController.getAllItems);

/**
 * @route   GET /api/inventory/statistics
 * @desc    Get inventory statistics
 * @access  Protected
 */
router.get('/statistics', inventoryController.getStatistics);

/**
 * @route   GET /api/inventory/low-stock
 * @desc    Get low stock items
 * @access  Protected
 */
router.get('/low-stock', inventoryController.getLowStockItems);

/**
 * @route   GET /api/inventory/out-of-stock
 * @desc    Get out of stock items
 * @access  Protected
 */
router.get('/out-of-stock', inventoryController.getOutOfStockItems);

/**
 * @route   GET /api/inventory/:id
 * @desc    Get single inventory item
 * @access  Protected
 */
router.get('/:id', inventoryController.getItemById);

/**
 * @route   POST /api/inventory
 * @desc    Create new inventory item
 * @access  Protected (Manager/Admin)
 */
router.post(
  '/',
  authMiddleware.authorize('admin', 'manager'),
  [
    body('sku').trim().notEmpty().withMessage('SKU is required'),
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('category').trim().notEmpty().withMessage('Category is required'),
    body('price')
      .isFloat({ min: 0 })
      .withMessage('Price must be a positive number'),
    body('quantity')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Quantity must be a positive integer'),
    body('reorderLevel')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Reorder level must be a positive integer'),
    validate,
  ],
  inventoryController.createItem
);

/**
 * @route   PUT /api/inventory/:id
 * @desc    Update inventory item
 * @access  Protected (Manager/Admin)
 */
router.put(
  '/:id',
  authMiddleware.authorize('admin', 'manager'),
  [
    body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
    body('price')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Price must be a positive number'),
    body('reorderLevel')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Reorder level must be a positive integer'),
    validate,
  ],
  inventoryController.updateItem
);

/**
 * @route   DELETE /api/inventory/:id
 * @desc    Delete inventory item
 * @access  Protected (Admin only)
 */
router.delete(
  '/:id',
  authMiddleware.authorize('admin'),
  inventoryController.deleteItem
);

/**
 * @route   PUT /api/inventory/bulk/update
 * @desc    Bulk update inventory items
 * @access  Protected (Manager/Admin)
 */
router.put(
  '/bulk/update',
  authMiddleware.authorize('admin', 'manager'),
  [body('items').isArray().withMessage('Items must be an array'), validate],
  inventoryController.bulkUpdate
);

module.exports = router;