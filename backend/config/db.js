const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // localhost এর বদলে 127.0.0.1 ব্যবহার করুন
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/youvabd');
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        console.log(`✅ Connected to MongoDB: ${conn.connection.name}`);
    } catch (err) {
        console.error("❌ MongoDB Connection Error:", err.message);
        // process.exit(1); <-- এই লাইনটি কমেন্ট করে দিন বা কেটে দিন
        console.log("⚠️ Server is running without Database. Search might work, but Login/Register won't.");
    }
};

module.exports = connectDB;