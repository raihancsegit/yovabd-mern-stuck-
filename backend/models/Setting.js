const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
    usdtToBdt: { type: Number, default: 120 }, // ডলার রেট
    profitMargin: { type: Number, default: 10 }, // ১০% লাভ
    serviceCharge: { type: Number, default: 500 } // ফিক্সড চার্জ (টাকায়)
});

module.exports = mongoose.model('Setting', settingSchema);