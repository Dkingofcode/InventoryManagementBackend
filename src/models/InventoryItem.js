const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const InventoryItem = sequelize.define('InventoryItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  sku: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: true,
    },
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [2, 200],
    },
  },
  description: {
    type: DataTypes.TEXT,
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: true,
    },
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0,
    },
  },
  unit: {
    type: DataTypes.STRING(20),
    defaultValue: 'pcs',
    validate: {
      isIn: [['pcs', 'kg', 'lbs', 'liters', 'gallons', 'meters', 'boxes', 'units']],
    },
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0,
    },
  },
  costPrice: {
    type: DataTypes.DECIMAL(10, 2),
    validate: {
      min: 0,
    },
  },
  reorderLevel: {
    type: DataTypes.INTEGER,
    defaultValue: 10,
    validate: {
      min: 0,
    },
  },
  maxStockLevel: {
    type: DataTypes.INTEGER,
    validate: {
      min: 0,
    },
  },
  location: {
    type: DataTypes.STRING(100),
  },
  supplier: {
    type: DataTypes.STRING(200),
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'discontinued'),
    defaultValue: 'active',
  },
  barcode: {
    type: DataTypes.STRING(100),
    unique: true,
  },
  imageUrl: {
    type: DataTypes.STRING(500),
  },
  notes: {
    type: DataTypes.TEXT,
  },
  lastRestocked: {
    type: DataTypes.DATE,
  },
}, {
  tableName: 'inventory_items',
  timestamps: true,
  indexes: [
    {
      fields: ['sku'],
    },
    {
      fields: ['category'],
    },
    {
      fields: ['status'],
    },
    {
      fields: ['barcode'],
    },
  ],
});

// Virtual field for stock status
InventoryItem.prototype.getStockStatus = function() {
  if (this.quantity <= 0) {
    return 'out_of_stock';
  } else if (this.quantity <= this.reorderLevel) {
    return 'low_stock';
  } else if (this.maxStockLevel && this.quantity >= this.maxStockLevel) {
    return 'overstock';
  }
  return 'in_stock';
};

// Virtual field for profit margin
InventoryItem.prototype.getProfitMargin = function() {
  if (!this.costPrice || this.costPrice === 0) {
    return null;
  }
  return ((this.price - this.costPrice) / this.costPrice * 100).toFixed(2);
};

module.exports = InventoryItem;



// const { Model, DataTypes } = require('sequelize');

// class InventoryItem extends Model {
//   // Virtual field for stock status
//   getStockStatus() {
//     if (this.quantity <= 0) {
//       return 'out_of_stock';
//     } else if (this.quantity <= this.reorderLevel) {
//       return 'low_stock';
//     } else if (this.maxStockLevel && this.quantity >= this.maxStockLevel) {
//       return 'overstock';
//     }
//     return 'in_stock';
//   }

//   // Virtual field for profit margin
//   getProfitMargin() {
//     if (!this.costPrice || this.costPrice === 0) {
//       return null;
//     }
//     return ((this.price - this.costPrice) / this.costPrice * 100).toFixed(2);
//   }

//   // Initialize model
//   static initModel(sequelize) {
//     InventoryItem.init(
//       {
//         id: {
//           type: DataTypes.UUID,
//           defaultValue: DataTypes.UUIDV4,
//           primaryKey: true,
//         },
//         sku: {
//           type: DataTypes.STRING(50),
//           allowNull: false,
//           unique: true,
//           validate: { notEmpty: true },
//         },
//         name: {
//           type: DataTypes.STRING(200),
//           allowNull: false,
//           validate: { notEmpty: true, len: [2, 200] },
//         },
//         description: { type: DataTypes.TEXT },
//         category: {
//           type: DataTypes.STRING(100),
//           allowNull: false,
//           validate: { notEmpty: true },
//         },
//         quantity: {
//           type: DataTypes.INTEGER,
//           allowNull: false,
//           defaultValue: 0,
//           validate: { min: 0 },
//         },
//         unit: {
//           type: DataTypes.STRING(20),
//           defaultValue: 'pcs',
//           validate: {
//             isIn: [['pcs', 'kg', 'lbs', 'liters', 'gallons', 'meters', 'boxes', 'units']],
//           },
//         },
//         price: {
//           type: DataTypes.DECIMAL(10, 2),
//           allowNull: false,
//           validate: { min: 0 },
//         },
//         costPrice: {
//           type: DataTypes.DECIMAL(10, 2),
//           validate: { min: 0 },
//         },
//         reorderLevel: {
//           type: DataTypes.INTEGER,
//           defaultValue: 10,
//           validate: { min: 0 },
//         },
//         maxStockLevel: {
//           type: DataTypes.INTEGER,
//           validate: { min: 0 },
//         },
//         location: { type: DataTypes.STRING(100) },
//         supplier: { type: DataTypes.STRING(200) },
//         status: {
//           type: DataTypes.ENUM('active', 'inactive', 'discontinued'),
//           defaultValue: 'active',
//         },
//         barcode: { type: DataTypes.STRING(100), unique: true },
//         imageUrl: { type: DataTypes.STRING(500) },
//         notes: { type: DataTypes.TEXT },
//         lastRestocked: { type: DataTypes.DATE },
//       },
//       {
//         sequelize,
//         modelName: 'InventoryItem',
//         tableName: 'inventory_items',
//         timestamps: true,
//         indexes: [
//           { fields: ['sku'] },
//           { fields: ['category'] },
//           { fields: ['status'] },
//           { fields: ['barcode'] },
//         ],
//       }
//     );
//   }
// }

// module.exports = InventoryItem;
