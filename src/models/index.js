const User = require('./User');
const InventoryItem = require('./InventoryItem');
const Transaction = require('./Transaction');
const Category = require('./Category');
//const User = require('./User');
const Product = require('./Product');
const Order = require('./Order');
const Review = require('./Review');
const Coupon = require('./Coupon');
const Address = require('./Address');
const OrderItem = require('./OrderItem');
// const Sequelize = require('sequelize');
// const sequelize = new Sequelize(process.env.DATABASE_URL, {
//   dialect: 'postgres',
//   logging: console.log,
// });

// const User = require('./User')(sequelize, Sequelize.DataTypes);
// const InventoryItem = require('./InventoryItem')(sequelize, Sequelize.DataTypes);
// const Product = require("./Product")(sequelize, Sequelize.DataTypes);
// const Address = require("./Address")(sequelize, Sequelize.DataTypes);
// const Category = require("./Category")(sequelize, Sequelize.DataTypes);
// const Coupon = require("./Coupon")(sequelize, Sequelize.DataTypes);
// const Order = require("./Order")(sequelize, Sequelize.DataTypes);
// const OrderItem = require("./OrderItem")(sequelize, Sequelize.DataTypes);
// const Review = require("./Review")(sequelize, Sequelize.DataTypes);
// const Transaction = require("./Transaction")(sequelize, Sequelize.DataTypes);

// ... all other models






// Product
Product.belongsTo(User, { as: 'seller', foreignKey: 'sellerId' });
User.hasMany(Product, { foreignKey: 'sellerId' });

// Review
Review.belongsTo(User, { foreignKey: 'userId' });
Review.belongsTo(Product, { foreignKey: 'productId' });

// Order
Order.belongsTo(User, { foreignKey: 'userId' });
Order.belongsTo(Address, { foreignKey: 'addressId' });
Order.belongsTo(Coupon, { foreignKey: 'couponId' });

// User
User.hasMany(Order, { foreignKey: 'userId' });



/* ======================
   ASSOCIATIONS
====================== */

// User → Address
User.hasMany(Address, {
  foreignKey: 'userId',
  as: 'addresses',
  onDelete: 'CASCADE',
});

// Address → User
Address.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});



// User - Transaction associations
User.hasMany(Transaction, {
  foreignKey: 'userId',
  as: 'transactions',
});
Transaction.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

// InventoryItem - Transaction associations
InventoryItem.hasMany(Transaction, {
  foreignKey: 'inventoryItemId',
  as: 'transactions',
});
Transaction.belongsTo(InventoryItem, {
  foreignKey: 'inventoryItemId',
  as: 'inventoryItem',
});

// Category - Category (self-referential) associations
Category.hasMany(Category, {
  foreignKey: 'parentId',
  as: 'subcategories',
});
Category.belongsTo(Category, {
  foreignKey: 'parentId',
  as: 'parent',
});

// Category ↔ Product
Category.hasMany(Product, {
  foreignKey: 'categoryId',
  as: 'products',
});

Product.belongsTo(Category, {
  foreignKey: 'categoryId',
  as: 'category',
});


// Order ↔ OrderItem
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

// Product ↔ OrderItem
Product.hasMany(OrderItem, { foreignKey: 'productId' });
OrderItem.belongsTo(Product, { foreignKey: 'productId' });


module.exports = {
  User,
  InventoryItem,
  Transaction,
  Category,
  Address,
  Order,
  Product,
  Review,
  Coupon,
  OrderItem
};