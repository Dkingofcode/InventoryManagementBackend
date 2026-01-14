const User = require('./User');
const InventoryItem = require('./InventoryItem');
const Transaction = require('./Transaction');
const Category = require('./Category');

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

module.exports = {
  User,
  InventoryItem,
  Transaction,
  Category,
};