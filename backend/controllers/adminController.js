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
    try {
        const banners = await Banner.find().sort({ createdAt: 1 });
        res.json(banners);
    } catch (err) { res.status(500).json({ error: "Fetch failed" }); }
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

        // শুধু সেই ব্যানারগুলো ফিল্টার করা হচ্ছে যেগুলোতে Image URL আছে
        const validBanners = banners.filter(b => b.imageUrl && b.imageUrl.trim() !== "");

        if (validBanners.length === 0) {
            // যদি কোনো ইমেজ না থাকে তবে সব ব্যানার মুছে দিবে
            await Banner.deleteMany({});
            return res.json({ message: "All banners removed" });
        }

        // আগের সব মুছে নতুনগুলো ইনসার্ট করা
        await Banner.deleteMany({});
        const savedBanners = await Banner.insertMany(validBanners);

        console.log(`✅ ${savedBanners.length} Banners synced to DB.`);
        res.json(savedBanners);
    } catch (err) {
        console.error("❌ Sync Error:", err.message);
        res.status(500).json({ error: "Failed to sync banners: " + err.message });
    }
};