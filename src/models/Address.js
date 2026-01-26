const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Address = sequelize.define(
  'Address',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    firstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    lastName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    address: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    city: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    state: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    country: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    zipcode: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },

    phone: {
      type: DataTypes.STRING(20),
    },

    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'user_id', // ✅ THIS FIXES IT
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },

    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active',
    },
  },
  {
    tableName: 'addresses',
    underscored: true,
    timestamps: true,
  }
);

module.exports = Address;




















// const { Model, DataTypes } = require('sequelize');

// class Address extends Model {
//   static initModel(sequelize) {
//     Address.init(
//       {
//         id: {
//           type: DataTypes.UUID,
//           defaultValue: DataTypes.UUIDV4,
//           primaryKey: true,
//         },

//         firstName: {
//           type: DataTypes.STRING(100),
//           allowNull: false,
//         },

//         lastName: {
//           type: DataTypes.STRING(100),
//           allowNull: false,
//         },

//         address: {
//           type: DataTypes.TEXT,
//           allowNull: false,
//         },

//         city: {
//           type: DataTypes.STRING(100),
//           allowNull: false,
//         },

//         state: {
//           type: DataTypes.STRING(100),
//           allowNull: false,
//         },

//         country: {
//           type: DataTypes.STRING(100),
//           allowNull: false,
//         },

//         zipcode: {
//           type: DataTypes.STRING(20),
//           allowNull: false,
//         },

//         phone: {
//           type: DataTypes.STRING(20),
//         },

//         userId: {
//           type: DataTypes.UUID,
//           allowNull: false,
//           field: 'user_id',
//           references: {
//             model: 'users',
//             key: 'id',
//           },
//           onDelete: 'CASCADE',
//         },

//         status: {
//           type: DataTypes.ENUM('active', 'inactive'),
//           defaultValue: 'active',
//         },
//       },
//       {
//         sequelize,
//         modelName: 'Address',
//         tableName: 'addresses',
//         underscored: true,
//         timestamps: true,
//       }
//     );
//   }
// }

// module.exports = Address;
