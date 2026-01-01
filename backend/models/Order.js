const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderItems: [
        {
            title: { type: String, required: true },
            qty: { type: Number, required: true },
            pic: { type: String, required: true },
            price: { type: Number, required: true },
            variation: { type: String },
            skuId: { type: String }
        }
    ],
    shippingAddress: {
        fullName: { type: String, required: true },
        phone: { type: String, required: true },
        city: { type: String, required: true },
        address: { type: String, required: true },
    },
    paymentMethod: { type: String, default: 'usdt' },
    totalPrice: { type: Number, required: true },
    status: { type: String, default: 'Pending' },
    paymentStatus: { type: String, default: 'Unpaid' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);