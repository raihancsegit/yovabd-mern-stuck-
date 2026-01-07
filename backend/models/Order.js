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
        postCode: { type: String }
    },
    // নতুন ফিল্ডসমূহ
    subTotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    totalPrice: { type: Number, required: true },
    shippingMethod: { type: String },
    orderNote: { type: String },
    paymentMethod: { type: String, required: true },
    paymentStatus: { type: String, default: 'Pending' },
    status: { type: String, default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);