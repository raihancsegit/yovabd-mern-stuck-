const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
    // --- ১. কারেন্সি ও প্রাইসিং ---
    usdtToBdt: { type: Number, default: 122 },     // ১ ডলার = কত টাকা
    usdtToCny: { type: Number, default: 7.2 },     // ১৬৮৮ এর দাম (CNY) থেকে ডলারে কনভার্ট করতে
    profitMargin: { type: Number, default: 10 },    // পণ্যের দামের ওপর কত % লাভ হবে (১০% বা ২০%)
    serviceCharge: { type: Number, default: 50 },   // ফিক্সড সার্ভিস চার্জ

    // --- ২. শিপিং সেটিংস ---
    shippingRateAir: { type: Number, default: 700 },
    shippingTextAir: { type: String, default: "12-15 Days Delivery" },
    shippingRateSea: { type: Number, default: 400 },
    shippingTextSea: { type: String, default: "45-60 Days Delivery" },

    // --- ৩. পেমেন্ট ও লিমিট ---
    minOrderValue: { type: Number, default: 10 },  // নূন্যতম কত ডলারের অর্ডার নেওয়া হবে
    usdtAddress: { type: String, default: "" },    // TRC20 Wallet Address
    bkashNumber: { type: String, default: "" },    // বিকাশ নম্বর
    nagadNumber: { type: String, default: "" },     // নগদ নম্বর

    // --- ৪. কন্টাক্ট ও এপিআই ---
    contactPhone: { type: String, default: "" },
    contactEmail: { type: String, default: "" },
    rapidApiKey: { type: String, default: "" },
    rapidApiHost: { type: String, default: "otapi-1688.p.rapidapi.com" }
}, { timestamps: true });

module.exports = mongoose.model('Setting', settingSchema);