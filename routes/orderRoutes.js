const express = require('express');
const router = express.Router();

const {
    getOrders,
    getOrder,
    deleteOrder
} = require('../controllers/orderController');

// GET /api/orders
router.get('/', getOrders);

// GET /api/orders/:id
router.get('/:id', getOrder);

// DELETE /api/orders/:id
router.delete('/:id', deleteOrder);

module.exports = router;

