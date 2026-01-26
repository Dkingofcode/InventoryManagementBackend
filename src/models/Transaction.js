const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Transaction = sequelize.define(
  'Transaction',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    inventoryItemId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'inventory_item_id', // ✅ FIX
      references: {
        model: 'inventory_items',
        key: 'id',
      },
    },

    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'user_id', // ✅ FIX
      references: {
        model: 'users',
        key: 'id',
      },
    },

    type: {
      type: DataTypes.ENUM(
        'in',
        'out',
        'adjustment',
        'return',
        'damage',
        'transfer'
      ),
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
      field: 'previous_quantity',
    },

    newQuantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'new_quantity',
    },

    unitPrice: {
      type: DataTypes.DECIMAL(10, 2),
      field: 'unit_price',
    },

    totalValue: {
      type: DataTypes.DECIMAL(10, 2),
      field: 'total_value',
    },

    referenceNumber: {
      type: DataTypes.STRING(100),
      field: 'reference_number',
    },

    notes: {
      type: DataTypes.TEXT,
    },

    fromLocation: {
      type: DataTypes.STRING(100),
      field: 'from_location',
    },

    toLocation: {
      type: DataTypes.STRING(100),
      field: 'to_location',
    },
  },
  {
    tableName: 'transactions',
    timestamps: true,
    underscored: true, // ✅ IMPORTANT

    indexes: [
      {
        fields: ['inventory_item_id'], // ✅ DB column
      },
      {
        fields: ['user_id'], // ✅ DB column
      },
      {
        fields: ['type'],
      },
      {
        fields: ['created_at'], // ✅ DB column
      },
    ],
  }
);

module.exports = Transaction;










// const { Model, DataTypes } = require('sequelize');

// class Transaction extends Model {
//   static initModel(sequelize) {
//     Transaction.init(
//       {
//         id: {
//           type: DataTypes.UUID,
//           defaultValue: DataTypes.UUIDV4,
//           primaryKey: true,
//         },

//         inventoryItemId: {
//           type: DataTypes.UUID,
//           allowNull: false,
//           field: 'inventory_item_id',
//           references: {
//             model: 'inventory_items',
//             key: 'id',
//           },
//         },

//         userId: {
//           type: DataTypes.UUID,
//           allowNull: false,
//           field: 'user_id',
//           references: {
//             model: 'users',
//             key: 'id',
//           },
//         },

//         type: {
//           type: DataTypes.ENUM(
//             'in',
//             'out',
//             'adjustment',
//             'return',
//             'damage',
//             'transfer'
//           ),
//           allowNull: false,
//         },

//         quantity: {
//           type: DataTypes.INTEGER,
//           allowNull: false,
//           validate: {
//             notZero(value) {
//               if (value === 0) {
//                 throw new Error('Quantity cannot be zero');
//               }
//             },
//           },
//         },

//         previousQuantity: {
//           type: DataTypes.INTEGER,
//           allowNull: false,
//           field: 'previous_quantity',
//         },

//         newQuantity: {
//           type: DataTypes.INTEGER,
//           allowNull: false,
//           field: 'new_quantity',
//         },

//         unitPrice: {
//           type: DataTypes.DECIMAL(10, 2),
//           field: 'unit_price',
//         },

//         totalValue: {
//           type: DataTypes.DECIMAL(10, 2),
//           field: 'total_value',
//         },

//         referenceNumber: {
//           type: DataTypes.STRING(100),
//           field: 'reference_number',
//         },

//         notes: {
//           type: DataTypes.TEXT,
//         },

//         fromLocation: {
//           type: DataTypes.STRING(100),
//           field: 'from_location',
//         },

//         toLocation: {
//           type: DataTypes.STRING(100),
//           field: 'to_location',
//         },
//       },
//       {
//         sequelize,
//         modelName: 'Transaction',
//         tableName: 'transactions',
//         timestamps: true,
//         underscored: true,
//         indexes: [
//           { fields: ['inventory_item_id'] },
//           { fields: ['user_id'] },
//           { fields: ['type'] },
//           { fields: ['created_at'] },
//         ],
//       }
//     );
//   }
// }

// module.exports = Transaction;
