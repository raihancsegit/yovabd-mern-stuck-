const express = require('express');
const router = express.Router();
const { searchProducts, getProductDetails } = require('../controllers/productController');
const { register, login } = require('../controllers/authController');
const { createOrder } = require('../controllers/orderController');
const auth = require('../middleware/auth');

// Auth Routes
router.post('/auth/register', register);
router.post('/auth/login', login);

// Product Routes
router.get('/search', searchProducts);
router.get('/details/:id', getProductDetails);

// Order Routes
router.post('/orders', auth, createOrder);

module.exports = router;