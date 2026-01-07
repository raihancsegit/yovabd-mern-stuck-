const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
    try {
        const {
            orderItems,
            shippingAddress,
            subTotal,
            discount,
            totalPrice,
            paymentMethod,
            shippingMethod,
            orderNote
        } = req.body;

        // ভ্যালিডেশন চেক
        if (!orderItems || orderItems.length === 0) {
            return res.status(400).json({ error: "No items in order" });
        }

        const order = new Order({
            user: req.user.id, // authMiddleware থেকে আসছে
            orderItems,
            shippingAddress,
            subTotal,
            discount,
            totalPrice,
            paymentMethod,
            shippingMethod,
            orderNote,
            // যদি COD হয় তবে Pending, অন্যথায় Paid (আপাতত লজিক)
            paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Paid'
        });

        const savedOrder = await order.save();
        console.log("✅ Order Saved to DB:", savedOrder._id);
        res.status(201).json(savedOrder);

    } catch (error) {
        console.error("❌ Order Creation Error:", error.message);
        res.status(500).json({ error: "Failed to create order. " + error.message });
    }
};

// কাস্টমার তার নিজের অর্ডার দেখা
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch orders" });
    }
};

// এডমিন সব অর্ডার দেখা
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch all orders" });
    }
};

// এডমিন স্ট্যাটাস আপডেট করা
exports.updateOrderStatus = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (order) {
            order.status = req.body.status || order.status;
            order.paymentStatus = req.body.paymentStatus || order.paymentStatus;
            await order.save();
            res.json({ message: "Order status updated successfully" });
        } else {
            res.status(404).json({ error: "Order not found" });
        }
    } catch (error) {
        res.status(500).json({ error: "Update failed" });
    }
};

exports.getOrderStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const total = await Order.countDocuments({ user: userId });
        const pending = await Order.countDocuments({ user: userId, status: 'Pending' });
        const processing = await Order.countDocuments({ user: userId, status: 'Purchased' }); // বা আপনার প্রোসেসিং স্ট্যাটাস
        const completed = await Order.countDocuments({ user: userId, status: 'Delivered' });

        res.json({ total, pending, processing, completed });
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch stats" });
    }
};