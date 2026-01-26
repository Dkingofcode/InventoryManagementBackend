const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Category = sequelize.define('Category', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: true,
    },
  },
  description: {
    type: DataTypes.TEXT,
  },
  parentId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'categories',
      key: 'id',
    },
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive'),
    defaultValue: 'active',
  },
}, {
  tableName: 'categories',
  timestamps: true,
});

module.exports = Category;










// const { Model, DataTypes } = require('sequelize');

// class Category extends Model {
//   static initModel(sequelize) {
//     Category.init(
//       {
//         id: {
//           type: DataTypes.UUID,
//           defaultValue: DataTypes.UUIDV4,
//           primaryKey: true,
//         },
//         name: {
//           type: DataTypes.STRING(100),
//           allowNull: false,
//           unique: true,
//           validate: {
//             notEmpty: true,
//           },
//         },
//         description: {
//           type: DataTypes.TEXT,
//         },
//         parentId: {
//           type: DataTypes.UUID,
//           allowNull: true,
//           field: 'parent_id',
//           references: {
//             model: 'categories',
//             key: 'id',
//           },
//         },
//         status: {
//           type: DataTypes.ENUM('active', 'inactive'),
//           defaultValue: 'active',
//         },
//       },
//       {
//         sequelize,
//         modelName: 'Category',
//         tableName: 'categories',
//         timestamps: true,
//       }
//     );
//   }
// }

// module.exports = Category;




