const express = require('express');
const app = express();

app.use(express.json());

const PORT = 3000;

// In-memory array (NO DATABASE)
let items = [];
let currentId = 1;

/**
 * Root Route (Optional but Professional)
 */
app.get('/', (req, res) => {
    res.json({ message: "CRUD API is running 🚀" });
});

/**
 * CREATE - POST
 */
app.post('/items', (req, res) => {
    const { name, price } = req.body;

    if (!name || !price) {
        return res.status(400).json({
            message: "Name and price are required"
        });
    }

    const newItem = {
        id: currentId++,
        name,
        price
    };

    items.push(newItem);

    res.status(201).json({
        message: "Item created successfully",
        data: newItem
    });
});

/**
 * READ - GET ALL
 */
app.get('/items', (req, res) => {
    res.json(items);
});

/**
 * READ - GET BY ID
 */
app.get('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const item = items.find(i => i.id === id);

    if (!item) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    res.json(item);
});

/**
 * UPDATE - PUT (Full Update)
 */
app.put('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, price } = req.body;

    const item = items.find(i => i.id === id);

    if (!item) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    if (!name || !price) {
        return res.status(400).json({
            message: "Name and price are required"
        });
    }

    item.name = name;
    item.price = price;

    res.json({
        message: "Item updated successfully",
        data: item
    });
});

/**
 * UPDATE - PATCH (Partial Update)
 */
app.patch('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, price } = req.body;

    const item = items.find(i => i.id === id);

    if (!item) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    if (name) item.name = name;
    if (price) item.price = price;

    res.json({
        message: "Item partially updated",
        data: item
    });
});

/**
 * DELETE
 */
app.delete('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = items.findIndex(i => i.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    const deletedItem = items.splice(index, 1);

    res.json({
        message: "Item deleted successfully",
        data: deletedItem[0]
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
