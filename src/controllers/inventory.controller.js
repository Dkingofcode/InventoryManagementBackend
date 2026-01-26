const { InventoryItem, Transaction, Category } = require('../models');
const { Op, Sequelize } = require('sequelize');
const logger = require('../utils/logger');
const {sequelize} =  require("../models")

class InventoryController {
  // Get all inventory items with filtering, sorting, and pagination
  async getAllItems(req, res) {
    try {
      const {
        page = 1,
        limit = 20,
        search,
        category,
        status,
        sortBy = 'createdAt',
        order = 'DESC',
        stockStatus,
      } = req.query;

      const offset = (page - 1) * limit;

      // Build query
      const where = {};

      if (search) {
        where[Op.or] = [
          { name: { [Op.iLike]: `%${search}%` } },
          { sku: { [Op.iLike]: `%${search}%` } },
          { description: { [Op.iLike]: `%${search}%` } },
        ];
      }

      if (category) {
        where.category = category;
      }

      if (status) {
        where.status = status;
      }

      // Filter by stock status
      if (stockStatus) {
        if (stockStatus === 'out_of_stock') {
          where.quantity = 0;
        } else if (stockStatus === 'low_stock') {
          where.quantity = {
            [Op.gt]: 0,
            [Op.lte]: sequelize.col('reorder_level'),
          };
        }
      }

      const { count, rows } = await InventoryItem.findAndCountAll({
        where,
        order: [[sortBy, order.toUpperCase()]],
        limit: parseInt(limit),
        offset: parseInt(offset),
      });

      res.json({
        success: true,
        data: {
          items: rows,
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total: count,
            pages: Math.ceil(count / limit),
          },
        },
      });
    } catch (error) {
      logger.error('Get all items error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch inventory items',
        error: error.message,
      });
    }
  }

  // Get single inventory item by ID
  async getItemById(req, res) {
    try {
      const { id } = req.params;

      const item = await InventoryItem.findByPk(id, {
        include: [
          {
            association: 'transactions',
            limit: 10,
            order: [['createdAt', 'DESC']],
            include: ['user'],
          },
        ],
      });

      if (!item) {
        return res.status(404).json({
          success: false,
          message: 'Item not found',
        });
      }

      res.json({
        success: true,
        data: { item },
      });
    } catch (error) {
      logger.error('Get item by ID error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch item',
        error: error.message,
      });
    }
  }

  // Create new inventory item
  async createItem(req, res) {
    try {
      const itemData = req.body;

      // Check if SKU already exists
      const existingItem = await InventoryItem.findOne({
        where: { sku: itemData.sku },
      });

      if (existingItem) {
        return res.status(409).json({
          success: false,
          message: 'Item with this SKU already exists',
        });
      }

      const item = await InventoryItem.create(itemData);

      // Create initial transaction if quantity > 0
      if (item.quantity > 0) {
        await Transaction.create({
          inventoryItemId: item.id,
          userId: req.user.id,
          type: 'in',
          quantity: item.quantity,
          previousQuantity: 0,
          newQuantity: item.quantity,
          unitPrice: item.price,
          totalValue: item.price * item.quantity,
          notes: 'Initial stock',
        });
      }

      logger.info(`New item created: ${item.name} (${item.sku})`);

      res.status(201).json({
        success: true,
        message: 'Item created successfully',
        data: { item },
      });
    } catch (error) {
      logger.error('Create item error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to create item',
        error: error.message,
      });
    }
  }

  // Update inventory item
  async updateItem(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const item = await InventoryItem.findByPk(id);

      if (!item) {
        return res.status(404).json({
          success: false,
          message: 'Item not found',
        });
      }

      // Don't allow direct quantity updates
      if (updateData.quantity !== undefined) {
        return res.status(400).json({
          success: false,
          message: 'Use transaction endpoints to update quantity',
        });
      }

      await item.update(updateData);

      logger.info(`Item updated: ${item.name} (${item.sku})`);

      res.json({
        success: true,
        message: 'Item updated successfully',
        data: { item },
      });
    } catch (error) {
      logger.error('Update item error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to update item',
        error: error.message,
      });
    }
  }

  // Delete inventory item
  async deleteItem(req, res) {
    try {
      const { id } = req.params;

      const item = await InventoryItem.findByPk(id);

      if (!item) {
        return res.status(404).json({
          success: false,
          message: 'Item not found',
        });
      }

      await item.destroy();

      logger.info(`Item deleted: ${item.name} (${item.sku})`);

      res.json({
        success: true,
        message: 'Item deleted successfully',
      });
    } catch (error) {
      logger.error('Delete item error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to delete item',
        error: error.message,
      });
    }
  }

  // Get low stock items
  async getLowStockItems(req, res) {
    try {
      const { limit = 50 } = req.query;

      const items = await InventoryItem.findAll({
        where: {
          quantity: {
            [Op.gt]: 0,
            [Op.lte]: sequelize.col('reorder_level'),
          },
          status: 'active',
        },
        order: [['quantity', 'ASC']],
        limit: parseInt(limit),
      });

      res.json({
        success: true,
        data: { items },
      });
    } catch (error) {
      logger.error('Get low stock items error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch low stock items',
        error: error.message,
      });
    }
  }

  // Get out of stock items
  async getOutOfStockItems(req, res) {
    try {
      const { limit = 50 } = req.query;

      const items = await InventoryItem.findAll({
        where: {
          quantity: 0,
          status: 'active',
        },
        order: [['updatedAt', 'DESC']],
        limit: parseInt(limit),
      });

      res.json({
        success: true,
        data: { items },
      });
    } catch (error) {
      logger.error('Get out of stock items error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch out of stock items',
        error: error.message,
      });
    }
  }

  // Get inventory statistics





//const { sequelize } = require('../models');

async getStatistics(req, res) {
  try {
    const [[overview]] = await sequelize.query(`
      SELECT
        COUNT(*) AS "totalItems",
        COUNT(*) FILTER (WHERE status = 'active') AS "activeItems",
        COUNT(*) FILTER (
          WHERE quantity > 0 AND quantity <= reorder_level
        ) AS "lowStockCount",
        COUNT(*) FILTER (WHERE quantity = 0) AS "outOfStockCount",
        COALESCE(SUM(quantity * price), 0) AS "totalValue"
      FROM inventory_items
    `);

    const [categoryStats] = await sequelize.query(`
      SELECT
        category,
        COUNT(id) AS count,
        SUM(quantity) AS "totalQuantity"
      FROM inventory_items
      GROUP BY category
    `);

    res.json({
      success: true,
      data: {
        overview: {
          totalItems: Number(overview.totalItems),
          activeItems: Number(overview.activeItems),
          lowStockCount: Number(overview.lowStockCount),
          outOfStockCount: Number(overview.outOfStockCount),
          totalValue: Number(overview.totalValue).toFixed(2),
        },
        categoryStats,
      },
    });
  } catch (error) {
    logger.error('Get statistics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics',
    });
  }
}



  // Bulk update items
  async bulkUpdate(req, res) {
    try {
      const { items } = req.body;

      if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Items array is required',
        });
      }

      const promises = items.map(async ({ id, ...updateData }) => {
        const item = await InventoryItem.findByPk(id);
        if (item) {
          return item.update(updateData);
        }
        return null;
      });

      await Promise.all(promises);

      logger.info(`Bulk update completed for ${items.length} items`);

      res.json({
        success: true,
        message: 'Items updated successfully',
      });
    } catch (error) {
      logger.error('Bulk update error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to update items',
        error: error.message,
      });
    }
  }
}

module.exports = new InventoryController();