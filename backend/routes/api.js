const express = require('express');
const router = express.Router();

// ইমপোর্ট কন্ট্রোলারস
const productCtrl = require('../controllers/productController');
const authCtrl = require('../controllers/authController');
const orderCtrl = require('../controllers/orderController');
const settingCtrl = require('../controllers/settingController');
const adminCtrl = require('../controllers/adminController');
// ইমপোর্ট মিডলওয়্যার
const auth = require('../middleware/auth');
const admin = require('../middleware/adminAuth');

// --- পাবলিক রুটস ---
router.post('/auth/register', authCtrl.register);
router.post('/auth/login', authCtrl.login);
router.get('/search', productCtrl.searchProducts);
router.post('/search/image', productCtrl.searchByImage);
router.get('/details/:id', productCtrl.getProductDetails);
router.get('/banners', adminCtrl.getBanners);



// --- ইউজার রুটস ---
router.put('/auth/profile', auth, authCtrl.updateProfile)
router.post('/orders', auth, orderCtrl.createOrder);
router.get('/orders/stats', auth, orderCtrl.getOrderStats);
router.get('/orders/myorders', auth, orderCtrl.getMyOrders);

// --- এডমিন রুটস ---
router.get('/admin/orders', auth, admin, orderCtrl.getAllOrders);

router.put('/admin/orders/:id', auth, admin, orderCtrl.updateOrderStatus);
router.get('/admin/settings', auth, admin, settingCtrl.getSettings);
router.post('/admin/settings', auth, admin, settingCtrl.updateSettings);
router.get('/settings', settingCtrl.getSettings); // সবাই দেখতে পারবে


router.get('/admin/stats', auth, admin, adminCtrl.getDashboardStats);
router.get('/admin/banners', auth, admin, adminCtrl.getBanners);
router.post('/admin/banners', auth, admin, adminCtrl.addBanner);
router.delete('/admin/banners/:id', auth, admin, adminCtrl.deleteBanner);
router.post('/admin/banners/sync', auth, admin, adminCtrl.syncBanners);
router.get('/admin/orders/:id', auth, admin, orderCtrl.getOrderDetails);
router.put('/admin/orders/:id', auth, admin, orderCtrl.updateOrderStatus);
router.get('/admin/users', auth, admin, authCtrl.getAllUsers);
router.delete('/admin/users/:id', auth, admin, authCtrl.deleteUser);


module.exports = router;