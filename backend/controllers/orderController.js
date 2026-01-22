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
        const orders = await Order.find()
            .populate('user', 'name email phone') // ইউজারের তথ্যসহ
            .sort({ createdAt: -1 }); // নতুন অর্ডার সবার আগে
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: "Order fetch failed" });
    }
};

// এডমিন স্ট্যাটাস আপডেট করা
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status, paymentStatus, shippingPrice } = req.body;
        const order = await Order.findById(req.params.id);

        if (!order) return res.status(404).json({ error: "Order not found" });

        // ডাটা আপডেট
        if (status) order.status = status;
        if (paymentStatus) order.paymentStatus = paymentStatus;
        if (shippingPrice) order.totalPrice += parseFloat(shippingPrice); // শিপিং কস্ট যোগ করা

        await order.save();
        res.json({ message: "Order updated successfully", order });
    } catch (err) {
        res.status(500).json({ error: "Update failed" });
    }
};

exports.getOrderDetails = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('user', 'name email phone');
        if (!order) {
            return res.status(404).json({ error: "Order not found in database" });
        }
        res.json(order);
    } catch (err) {
        console.error("Single Order Fetch Error:", err.message);
        res.status(500).json({ error: "Failed to fetch order details" });
    }
};

// ৪. এডমিন স্ট্যাটাস আপডেট করা
// ৪. এডমিন স্ট্যাটাস বা পেমেন্ট বা শিপিং ফি আপডেট করা (FIXED)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status, paymentStatus, shippingPrice } = req.body;

        // ১. অর্ডারটি খুঁজে বের করা
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        // ২. স্ট্যাটাস আপডেট (যদি রিকোয়েস্টে থাকে)
        if (status) {
            order.status = status;
        }

        // ৩. পেমেন্ট স্ট্যাটাস আপডেট (যদি রিকোয়েস্টে থাকে)
        if (paymentStatus) {
            order.paymentStatus = paymentStatus;
        }

        // ৪. শিপিং চার্জ যোগ করার লজিক (নিরাপদ ক্যালকুলেশন)
        if (shippingPrice && !isNaN(shippingPrice)) {
            const extraCharge = parseFloat(shippingPrice);
            order.totalPrice = Number(order.totalPrice) + extraCharge;
            console.log(`💰 Added Shipping Fee: ${extraCharge}. New Total: ${order.totalPrice}`);
        }

        // ৫. ডাটাবেসে সেভ করা
        const updatedOrder = await order.save();

        res.json({
            message: "Order updated successfully",
            order: updatedOrder
        });

    } catch (error) {
        console.error("❌ Order Update Crash:", error.message);
        res.status(500).json({ error: "Server Error: " + error.message });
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