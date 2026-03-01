const express = require('express');
const router = express.Router();
const { getCart, addToCart, updateItem, removeItem, removeItemById } = require('../controllers/cartController');
const { auth } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router.use(auth, requireRole('customer'));
router.get('/', getCart);
router.post('/', addToCart);
router.put('/', updateItem);
router.delete('/:productId', removeItem);
router.delete('/item/:id', removeItemById);

module.exports = router;
