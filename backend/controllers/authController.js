const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { name, email, phone, password } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ error: "Email already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ name, email, phone, password: hashedPassword });
        await user.save();
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) { res.status(500).json({ error: "Registration failed" }); }
};

// login ফাংশনটি এভাবে আপডেট করুন:
exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ error: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: "Wrong password" });

        // 🔥 এখানে 'role' অবশ্যই যোগ করতে হবে
        const token = jwt.sign(
            { id: user._id, role: user.role }, // role যোগ করা হলো
            process.env.JWT_SECRET || 'secret',
            { expiresIn: '7d' }
        );

        res.json({
            token,
            user: {
                name: user.name,
                email: user.email,
                role: user.role // ফ্রন্টএন্ডের জন্য
            }
        });
    } catch (error) { res.status(500).json({ error: "Login failed" }); }
};

exports.updateProfile = async (req, res) => {
    try {
        const { name, email, phone, profilePic } = req.body;
        const user = await User.findById(req.user.id);

        if (user) {
            user.name = name || user.name;
            user.email = email || user.email;
            user.phone = phone || user.phone;
            user.profilePic = profilePic || user.profilePic;

            const updatedUser = await user.save();
            res.json({
                user: {
                    name: updatedUser.name,
                    email: updatedUser.email,
                    phone: updatedUser.phone,
                    role: updatedUser.role,
                    profilePic: updatedUser.profilePic
                }
            });
        }
    } catch (err) { res.status(500).json({ error: "Update failed" }); }
};