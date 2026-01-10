const jwt = require('jsonwebtoken');
const User = require('../models/User');

const adminAuth = async (req, res, next) => {
    // টার্মিনালে চেক করার জন্য
    console.log("Logged in user role:", req.user?.role);

    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ error: "Access Denied: You do not have admin permissions." });
    }
};

module.exports = adminAuth;