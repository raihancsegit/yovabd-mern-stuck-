const jwt = require('jsonwebtoken');
const User = require('../models/User');

const adminAuth = async (req, res, next) => {
    // ১. টোকেন চেক করা (authMiddleware অলরেডি req.user সেট করলে শুধু রোল চেক করলেই হয়)
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ error: "Access Denied: You do not have admin permissions." });
    }
};

module.exports = adminAuth;