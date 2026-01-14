const { DataTypes } = require('sequelize');
const { sequelize } = require("../config/db");


const InventoryItem = sequelize.define('InventoryItem', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    quantity: {
         type: DataTypes.INTEGER,
         allowNull: false,    
         defaultValue: 0,
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    category: {
        type: DataTypes.STRING,
    },
});

module.exports = InventoryItem;