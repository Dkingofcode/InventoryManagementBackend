const express = require('express');
const router = express.Router();
const InventoryItem = require('../models/InventoryItem');


// Get all inventory items
router.get('/', async (req, res) => {
    try{
        const items = await InventoryItem.findAll();
        res.json(items);
    }catch(error){
        res.status(500).json({ message: error.message });
    }
});


// Get a single inventory item by ID
router.get('/:id', async (req, res) => {
    try {
        const item = await InventoryItem.findByPk(req.params.id);
        if (item) {
            return res.status(404).json({ message: 'Item not found' });
        }
        res.json(item);
    }catch(error){
        res.status(500).json({ message: error.message });
    }
});


// Create a new inventory item
router.post('/', async (req, res) => {
    const { name, quantity, price, category } = req.body;
    try {
        const newItem = await InventoryItem.create({ name, quantity, price, category });
        res.status(201).json(newItem);
    }catch (error){
        res.status(400).json({ message: error.message });
    }
});


// Update an inventory item by ID
router.put('/:id', async (req, res) => {
    const { name, quantity, price, category } = req.body;

    try{
        const item = await InventoryItem.findByPk(req.params.id);
        if(!item){
            res.status(404).json({ message: "Item not found" });
        }
        await item.update({ name, quantity, price, category });
        res.json(item);
    }catch(error){
        res.status(400).json({ message: error.message });
    }
});


// Delete an inventory item by ID

router.delete(':/id', async (req, res) => {
    try{
        const item = await InventoryItem.findByPk(req.params.id);
        if(!item){
            return res.status(404).json({ message: 'Item not found' });
        }
        await item.destroy();
        res.json({ message: "Item deleted" });
    }catch(error){
        res.status(500).json({ message: error.message });
    }
});


module.exports = router;

























