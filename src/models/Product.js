const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Product = sequelize.define(
  'Product',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

 categoryId: {
  type: DataTypes.UUID,
  allowNull: false,
  field: 'category_id',
  references: {
    model: 'categories',
    key: 'id',
  },
},


    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    slug: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    description: {
      type: DataTypes.TEXT,
    },

    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

    images: {
      // [{ url, publicId }]
      type: DataTypes.JSONB,
      defaultValue: [],
    },

    sku: {
      type: DataTypes.STRING,
      unique: true,
    },

    stockQuantity: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    status: {
      type: DataTypes.ENUM('draft', 'active', 'inactive', 'out_of_stock'),
      defaultValue: 'draft',
    },

    isPublished: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },

    publishedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: 'products',
    timestamps: true,
  }
);

module.exports = Product;










// const { Model, DataTypes } = require('sequelize');

// class Product extends Model {
//   // Initialize model
//   static initModel(sequelize) {
//     Product.init(
//       {
//         id: {
//           type: DataTypes.UUID,
//           defaultValue: DataTypes.UUIDV4,
//           primaryKey: true,
//         },

//         name: {
//           type: DataTypes.STRING,
//           allowNull: false,
//         },

//         slug: {
//           type: DataTypes.STRING,
//           allowNull: false,
//           unique: true,
//         },

//         description: {
//           type: DataTypes.TEXT,
//         },

//         price: {
//           type: DataTypes.DECIMAL(10, 2),
//           allowNull: false,
//         },

//         images: {
//           // [{ url, publicId }]
//           type: DataTypes.JSONB,
//           defaultValue: [],
//         },

//         sku: {
//           type: DataTypes.STRING,
//           unique: true,
//         },

//         stockQuantity: {
//           type: DataTypes.INTEGER,
//           defaultValue: 0,
//         },

//         status: {
//           type: DataTypes.ENUM('draft', 'active', 'inactive', 'out_of_stock'),
//           defaultValue: 'draft',
//         },

//         isPublished: {
//           type: DataTypes.BOOLEAN,
//           defaultValue: false,
//         },

//         publishedAt: {
//           type: DataTypes.DATE,
//         },
//       },
//       {
//         sequelize,
//         modelName: 'Product',
//         tableName: 'products',
//         timestamps: true,
//       }
//     );
//   }
// }

// module.exports = Product;
