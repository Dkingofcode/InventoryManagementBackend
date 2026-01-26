const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Order = sequelize.define(
  'Order',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    orderNumber: {
      type: DataTypes.STRING,
      unique: true,
    },

   

    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM(
        'pending',
        'confirmed',
        'processing',
        'shipped',
        'delivered',
        'cancelled'
      ),
      defaultValue: 'pending',
    },

    paymentStatus: {
      type: DataTypes.ENUM('pending', 'paid', 'failed', 'refunded'),
      defaultValue: 'pending',
    },
  },
  {
    tableName: 'orders',
    timestamps: true,
  }
);

module.exports = Order;

















// const { Model, DataTypes } = require('sequelize');

// class Order extends Model {
//   // Initialize model
//   static initModel(sequelize) {
//     Order.init(
//       {
//         id: {
//           type: DataTypes.UUID,
//           defaultValue: DataTypes.UUIDV4,
//           primaryKey: true,
//         },

//         orderNumber: {
//           type: DataTypes.STRING,
//           unique: true,
//         },

//         total: {
//           type: DataTypes.DECIMAL(10, 2),
//           allowNull: false,
//         },

//         status: {
//           type: DataTypes.ENUM(
//             'pending',
//             'confirmed',
//             'processing',
//             'shipped',
//             'delivered',
//             'cancelled'
//           ),
//           defaultValue: 'pending',
//         },

//         paymentStatus: {
//           type: DataTypes.ENUM('pending', 'paid', 'failed', 'refunded'),
//           defaultValue: 'pending',
//         },
//       },
//       {
//         sequelize,
//         modelName: 'Order',
//         tableName: 'orders',
//         timestamps: true,
//       }
//     );
//   }
// }

// module.exports = Order;
