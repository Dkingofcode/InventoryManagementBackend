const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Review = sequelize.define(
  'Review',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 5,
      },
    },

    comment: {
      type: DataTypes.TEXT,
    },

    status: {
      type: DataTypes.ENUM('pending', 'approved', 'rejected'),
      defaultValue: 'pending',
    },
  },
  {
    tableName: 'reviews',
    timestamps: true,
  }
);

module.exports = Review;












// const { Model, DataTypes } = require('sequelize');

// class Review extends Model {
//   static initModel(sequelize) {
//     Review.init(
//       {
//         id: {
//           type: DataTypes.UUID,
//           defaultValue: DataTypes.UUIDV4,
//           primaryKey: true,
//         },

//         rating: {
//           type: DataTypes.INTEGER,
//           allowNull: false,
//           validate: {
//             min: 1,
//             max: 5,
//           },
//         },

//         comment: {
//           type: DataTypes.TEXT,
//         },

//         status: {
//           type: DataTypes.ENUM('pending', 'approved', 'rejected'),
//           defaultValue: 'pending',
//         },
//       },
//       {
//         sequelize,
//         modelName: 'Review',
//         tableName: 'reviews',
//         timestamps: true,
//       }
//     );
//   }
// }

// module.exports = Review;
