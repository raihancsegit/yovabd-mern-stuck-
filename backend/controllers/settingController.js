const Setting = require('../models/Setting');

exports.getSettings = async (req, res) => {
    try {
        let settings = await Setting.findOne();
        if (!settings) settings = await Setting.create({});
        res.json(settings);
    } catch (err) { res.status(500).json({ error: "Fetch failed" }); }
};

exports.updateSettings = async (req, res) => {
    try {
        const updated = await Setting.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.json(updated);
    } catch (err) { res.status(500).json({ error: "Update failed" }); }
};