const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
    try {
        const { orderItems, shippingAddress, totalPrice, paymentMethod } = req.body;

        if (!orderItems || orderItems.length === 0) {
            return res.status(400).json({ error: "No items in order" });
        }

        const order = new Order({
            user: req.user.id,
            orderItems,
            shippingAddress,
            totalPrice,
            paymentMethod
        });

        const savedOrder = await order.save();
        res.status(201).json(savedOrder);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to create order" });
    }
};