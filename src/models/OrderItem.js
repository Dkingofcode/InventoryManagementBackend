const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const OrderItem = sequelize.define(
  'OrderItem',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    orderId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    productId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  },
  {
    tableName: 'order_items',
    timestamps: false,
  }
);

module.exports = OrderItem;













// const { Model, DataTypes } = require('sequelize');

// class OrderItem extends Model {
//   static initModel(sequelize) {
//     OrderItem.init(
//       {
//         id: {
//           type: DataTypes.UUID,
//           defaultValue: DataTypes.UUIDV4,
//           primaryKey: true,
//         },
//         orderId: {
//           type: DataTypes.UUID,
//           allowNull: false,
//         },
//         productId: {
//           type: DataTypes.UUID,
//           allowNull: false,
//         },
//         quantity: {
//           type: DataTypes.INTEGER,
//           allowNull: false,
//         },
//         price: {
//           type: DataTypes.DECIMAL(10, 2),
//           allowNull: false,
//         },
//       },
//       {
//         sequelize,
//         modelName: 'OrderItem',
//         tableName: 'order_items',
//         timestamps: false,
//       }
//     );
//   }
// }

// module.exports = OrderItem;
