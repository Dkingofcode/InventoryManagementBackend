const { Transaction, InventoryItem, User } = require('../models');
const { sequelize } = require('../config/db');
const { Op } = require('sequelize');
const logger = require('../utils/logger');

class TransactionController {
  // Get all transactions with filtering   
  async getAllTransactions(req, res) {
    try {
      const {
        page = 1,
        limit = 20,
        type,
        itemId,
        startDate,
        endDate,
        sortBy = 'createdAt',
        order = 'DESC',
      } = req.query;

      const offset = (page - 1) * limit;
      const where = {};

      if (type) {
        where.type = type;
      }

      if (itemId) {
        where.inventoryItemId = itemId;
      }

      if (startDate || endDate) {
        where.createdAt = {};
        if (startDate) where.createdAt[Op.gte] = new Date(startDate);
        if (endDate) where.createdAt[Op.lte] = new Date(endDate);
      }

      const { count, rows } = await Transaction.findAndCountAll({
        where,
        include: [
          {
            association: 'inventoryItem',
            attributes: ['id', 'name', 'sku'],
          },
          {
            association: 'user',
            attributes: ['id', 'firstName', 'lastName', 'email'],
          },
        ],
        order: [[sortBy, order.toUpperCase()]],
        limit: parseInt(limit),
        offset: parseInt(offset),
      });

      res.json({
        success: true,
        data: {
          transactions: rows,
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total: count,
            pages: Math.ceil(count / limit),
          },
        },
      });
    } catch (error) {
      logger.error('Get all transactions error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch transactions',
        error: error.message,
      });
    }
  }

  // Create transaction (stock in)
  async stockIn(req, res) {
    const t = await sequelize.transaction();

    try {
      const { itemId, quantity, unitPrice, notes, referenceNumber } = req.body;

      const item = await InventoryItem.findByPk(itemId, { transaction: t });

      if (!item) {
        await t.rollback();
        return res.status(404).json({
          success: false,
          message: 'Item not found',
        });
      }

      const previousQuantity = item.quantity;
      const newQuantity = previousQuantity + quantity;

      // Update item quantity
      await item.update(
        {
          quantity: newQuantity,
          lastRestocked: new Date(),
        },
        { transaction: t }
      );

      // Create transaction record
      const transaction = await Transaction.create(
        {
          inventoryItemId: itemId,
          userId: req.user.id,
          type: 'in',
          quantity,
          previousQuantity,
          newQuantity,
          unitPrice: unitPrice || item.price,
          totalValue: (unitPrice || item.price) * quantity,
          referenceNumber,
          notes,
        },
        { transaction: t }
      );

      await t.commit();

      logger.info(
        `Stock in: ${item.name} (${item.sku}), Quantity: ${quantity}`
      );

      res.status(201).json({
        success: true,
        message: 'Stock added successfully',
        data: { transaction, item },
      });
    } catch (error) {
      await t.rollback();
      logger.error('Stock in error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to add stock',
        error: error.message,
      });
    }
  }

  // Create transaction (stock out)
  async stockOut(req, res) {
    const t = await sequelize.transaction();

    try {
      const { itemId, quantity, unitPrice, notes, referenceNumber } = req.body;

      const item = await InventoryItem.findByPk(itemId, { transaction: t });

      if (!item) {
        await t.rollback();
        return res.status(404).json({
          success: false,
          message: 'Item not found',
        });
      }

      if (item.quantity < quantity) {
        await t.rollback();
        return res.status(400).json({
          success: false,
          message: 'Insufficient stock',
          available: item.quantity,
          requested: quantity,
        });
      }

      const previousQuantity = item.quantity;
      const newQuantity = previousQuantity - quantity;

      // Update item quantity
      await item.update({ quantity: newQuantity }, { transaction: t });

      // Create transaction record
      const transaction = await Transaction.create(
        {
          inventoryItemId: itemId,
          userId: req.user.id,
          type: 'out',
          quantity: quantity,
          previousQuantity,
          newQuantity,
          unitPrice: unitPrice || item.price,
          totalValue: (unitPrice || item.price) * quantity,
          referenceNumber,
          notes,
        },
        { transaction: t }
      );

      await t.commit();

      logger.info(
        `Stock out: ${item.name} (${item.sku}), Quantity: ${quantity}`
      );

      res.status(201).json({
        success: true,
        message: 'Stock removed successfully',
        data: { transaction, item },
      });
    } catch (error) {
      await t.rollback();
      logger.error('Stock out error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to remove stock',
        error: error.message,
      });
    }
  }

  // Adjust stock (for corrections)
  async adjustStock(req, res) {
    const t = await sequelize.transaction();

    try {
      const { itemId, newQuantity, notes, referenceNumber } = req.body;

      const item = await InventoryItem.findByPk(itemId, { transaction: t });

      if (!item) {
        await t.rollback();
        return res.status(404).json({
          success: false,
          message: 'Item not found',
        });
      }

      const previousQuantity = item.quantity;
      const quantityDifference = newQuantity - previousQuantity;

      // Update item quantity
      await item.update({ quantity: newQuantity }, { transaction: t });

      // Create transaction record
      const transaction = await Transaction.create(
        {
          inventoryItemId: itemId,
          userId: req.user.id,
          type: 'adjustment',
          quantity: quantityDifference,
          previousQuantity,
          newQuantity,
          unitPrice: item.price,
          totalValue: item.price * Math.abs(quantityDifference),
          referenceNumber,
          notes: notes || 'Stock adjustment',
        },
        { transaction: t }
      );

      await t.commit();

      logger.info(
        `Stock adjusted: ${item.name} (${item.sku}), From ${previousQuantity} to ${newQuantity}`
      );

      res.status(201).json({
        success: true,
        message: 'Stock adjusted successfully',
        data: { transaction, item },
      });
    } catch (error) {
      await t.rollback();
      logger.error('Stock adjustment error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to adjust stock',
        error: error.message,
      });
    }
  }

  // Get transaction by ID
  async getTransactionById(req, res) {
    try {
      const { id } = req.params;

      const transaction = await Transaction.findByPk(id, {
        include: [
          {
            association: 'inventoryItem',
          },
          {
            association: 'user',
            attributes: ['id', 'firstName', 'lastName', 'email'],
          },
        ],
      });

      if (!transaction) {
        return res.status(404).json({
          success: false,
          message: 'Transaction not found',
        });
      }

      res.json({
        success: true,
        data: { transaction },
      });
    } catch (error) {
      logger.error('Get transaction error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch transaction',
        error: error.message,
      });
    }
  }

  // Get transaction statistics
  async getStatistics(req, res) {
    try {
      const { startDate, endDate } = req.query;

      const where = {};
      if (startDate || endDate) {
        where.createdAt = {};
        if (startDate) where.createdAt[Op.gte] = new Date(startDate);
        if (endDate) where.createdAt[Op.lte] = new Date(endDate);
      }

      const typeStats = await Transaction.findAll({
        attributes: [
          'type',
          [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
          [sequelize.fn('SUM', sequelize.col('total_value')), 'totalValue'],
        ],
        where,
        group: ['type'],
      });

      const totalTransactions = await Transaction.count({ where });

      res.json({
        success: true,
        data: {
          totalTransactions,
          typeStats,
        },
      });
    } catch (error) {
      logger.error('Get transaction statistics error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch statistics',
        error: error.message,
      });
    }
  }
}

module.exports = new TransactionController();