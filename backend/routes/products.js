const express = require('express');
const router = express.Router();
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { addReview } = require('../controllers/productController');
const { auth } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');
const { body, query } = require('express-validator');
const { validate } = require('../middleware/validate');

// GET /products supports: q (search), page, limit, category
router.get('/', [
	query('page').optional().isInt({ min: 1 }).toInt(),
	query('limit').optional().isInt({ min: 1, max: 100 }).toInt()
], getProducts);
router.get('/:id', getProduct);
router.post('/', auth, requireRole('seller'), [
	body('title').notEmpty().withMessage('Title is required'),
	body('description').notEmpty().withMessage('Description is required'),
	body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than 0'),
	body('image').optional().isString(),
	body('category').optional().isString()
], validate, createProduct);

router.put('/:id', auth, requireRole('seller'), [
	body('title').optional().notEmpty().withMessage('Title must not be empty'),
	body('description').optional().notEmpty().withMessage('Description must not be empty'),
	body('price').optional().isFloat({ gt: 0 }).withMessage('Price must be greater than 0'),
	body('image').optional().isString(),
	body('category').optional().isString()
], validate, updateProduct);

router.delete('/:id', auth, requireRole('seller'), deleteProduct);

// POST /products/:id/reviews - customers only
router.post('/:id/reviews', auth, requireRole('customer'), [
	body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be 1-5'),
	body('comment').optional().isString()
], validate, addReview);

module.exports = router;
