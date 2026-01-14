const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Transaction = sequelize.define('Transaction', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  inventoryItemId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'inventory_items',
      key: 'id',
    },
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  type: {
    type: DataTypes.ENUM('in', 'out', 'adjustment', 'return', 'damage', 'transfer'),
    allowNull: false,
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      notZero(value) {
        if (value === 0) {
          throw new Error('Quantity cannot be zero');
        }
      },
    },
  },
  previousQuantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  newQuantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  unitPrice: {
    type: DataTypes.DECIMAL(10, 2),
  },
  totalValue: {
    type: DataTypes.DECIMAL(10, 2),
  },
  referenceNumber: {
    type: DataTypes.STRING(100),
  },
  notes: {
    type: DataTypes.TEXT,
  },
  fromLocation: {
    type: DataTypes.STRING(100),
  },
  toLocation: {
    type: DataTypes.STRING(100),
  },
}, {
  tableName: 'transactions',
  timestamps: true,
  indexes: [
    {
      fields: ['inventoryItemId'],
    },
    {
      fields: ['userId'],
    },
    {
      fields: ['type'],
    },
    {
      fields: ['createdAt'],
    },
  ],
});

module.exports = Transaction;