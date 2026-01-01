const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const apiRoutes = require('./routes/api');

const app = express();

// ১. পোর্টের ঝামেলা এড়াতে ৫০০৫ ব্যবহার করছি
const PORT = 5005;

// ২. স্ট্যান্ডার্ড CORS ব্যবহার করুন
app.use(cors({
    origin: 'http://localhost:5173', // আপনার ফ্রন্টএন্ড ইউআরএল
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// DB Connect
connectDB();

// ৩. রুটস
app.use('/api', apiRoutes);

app.listen(PORT, () => console.log(`🚀 YouvaBD Backend running on port ${PORT}`));