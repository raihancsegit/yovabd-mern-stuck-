const Order = require('../models/Order');
const User = require('../models/User');
const Banner = require('../models/Banner');

exports.getDashboardStats = async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments();
        const totalUsers = await User.countDocuments();
        const orders = await Order.find();
        const totalRevenue = orders.reduce((acc, curr) => acc + curr.totalPrice, 0);
        const pendingOrders = await Order.countDocuments({ status: 'Pending' });

        res.json({ totalOrders, totalUsers, totalRevenue, pendingOrders });
    } catch (err) { res.status(500).json({ error: "Stats failed" }); }
};

// ব্যানার ম্যানেজমেন্ট
exports.getBanners = async (req, res) => {
    const banners = await Banner.find();
    res.json(banners);
};

exports.addBanner = async (req, res) => {
    const banner = new Banner(req.body);
    await banner.save();
    res.json(banner);
};

exports.deleteBanner = async (req, res) => {
    await Banner.findByIdAndDelete(req.params.id);
    res.json({ message: "Banner deleted" });
};

exports.syncBanners = async (req, res) => {
    try {
        const { banners } = req.body;
        // আগের সব ব্যানার ডিলিট করে নতুনগুলো সেভ করা (Repeater logic)
        await Banner.deleteMany({});
        const savedBanners = await Banner.insertMany(banners);
        res.json(savedBanners);
    } catch (err) {
        res.status(500).json({ error: "Failed to sync banners" });
    }
};