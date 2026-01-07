const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
    siteName: { type: String, default: "YouvaBD" },
    usdtToBdt: { type: Number, default: 120 },
    profitMargin: { type: Number, default: 10 },
    serviceCharge: { type: Number, default: 50 },

    // --- শিপিং রেট ও টেক্সট ---
    shippingRateAir: { type: Number, default: 700 },
    shippingTextAir: { type: String, default: "12-15 Days Delivery" },
    shippingRateSea: { type: Number, default: 400 },
    shippingTextSea: { type: String, default: "45-60 Days Delivery" },

    // --- কন্টাক্ট সেটিংস ---
    contactPhone: { type: String, default: "" },
    contactEmail: { type: String, default: "" },
    siteAddress: { type: String, default: "" },

    // --- এপিআই সেটিংস ---
    rapidApiKey: { type: String, default: "" },
    rapidApiHost: { type: String, default: "otapi-1688.p.rapidapi.com" }
}, { timestamps: true });

module.exports = mongoose.model('Setting', settingSchema);