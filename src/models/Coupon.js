const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Coupon = sequelize.define(
  'Coupon',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    discountType: {
      type: DataTypes.ENUM('percentage', 'fixed'),
      allowNull: false,
    },

    discountValue: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

    minOrderAmount: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },

    maxDiscountAmount: {
      type: DataTypes.DECIMAL(10, 2),
    },

    usageLimit: {
      type: DataTypes.INTEGER,
    },

    usedCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    expiresAt: {
      type: DataTypes.DATE,
    },

    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: 'coupons',
    timestamps: true,
  }
);

module.exports = Coupon;












// const { Model, DataTypes } = require('sequelize');

// class Coupon extends Model {
//   static initModel(sequelize) {
//     Coupon.init(
//       {
//         id: {
//           type: DataTypes.UUID,
//           defaultValue: DataTypes.UUIDV4,
//           primaryKey: true,
//         },
//         code: {
//           type: DataTypes.STRING,
//           allowNull: false,
//           unique: true,
//         },
//         discountType: {
//           type: DataTypes.ENUM('percentage', 'fixed'),
//           allowNull: false,
//         },
//         discountValue: {
//           type: DataTypes.DECIMAL(10, 2),
//           allowNull: false,
//         },
//         minOrderAmount: {
//           type: DataTypes.DECIMAL(10, 2),
//           defaultValue: 0,
//         },
//         maxDiscountAmount: {
//           type: DataTypes.DECIMAL(10, 2),
//         },
//         usageLimit: {
//           type: DataTypes.INTEGER,
//         },
//         usedCount: {
//           type: DataTypes.INTEGER,
//           defaultValue: 0,
//         },
//         expiresAt: {
//           type: DataTypes.DATE,
//         },
//         isActive: {
//           type: DataTypes.BOOLEAN,
//           defaultValue: true,
//         },
//       },
//       {
//         sequelize,
//         modelName: 'Coupon',
//         tableName: 'coupons',
//         timestamps: true,
//       }
//     );
//   }
// }

// module.exports = Coupon;
