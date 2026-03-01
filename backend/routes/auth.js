const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const { body } = require('express-validator');
const { validate } = require('../middleware/validate');

router.post('/register', [
	body('name').notEmpty().withMessage('Name is required'),
	body('email').isEmail().withMessage('Valid email required'),
	body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
	body('role').isIn(['seller','customer']).withMessage('Role must be seller or customer')
], validate, register);

router.post('/login', [
	body('email').isEmail().withMessage('Valid email required'),
	body('password').notEmpty().withMessage('Password required')
], validate, login);

module.exports = router;
