const axios = require('axios');
const Setting = require('../models/Setting'); // সেটিংস মডেল ইমপোর্ট

// ১. সেলস ভলিউমকে সংখ্যায় রূপান্তর করার ফাংশন (Internal Helper)
const parseSalesCount = (s) => {
    if (!s) return 0;
    let str = s.toString();
    if (str.includes('万')) {
        return parseFloat(str.replace('万', '')) * 10000;
    }
    return parseInt(str.replace(/[^0-9]/g, '')) || 0;
};

// ২. ডাইনামিক প্রাইস ক্যালকুলেশন ইঞ্জিন (Internal Helper)
// ১৬৮৮ থেকে আসা CNY দামকে আপনার সেটিংস অনুযায়ী USDT তে কনভার্ট করবে
const calculateDynamicPrice = (originalCny, settings) => {
    const cny = parseFloat(originalCny) || 0;
    const margin = parseFloat(settings.profitMargin) || 0; // উদা: ১০%
    const cnyToUsdt = parseFloat(settings.usdtToCny) || 7.2; // উদা: ৭.২

    // স্টেপ ১: CNY থেকে USDT (যেমন: ১০০ ইউয়ান / ৭.২ = ১৩.৮৮ ডলার)
    let priceUSD = cny / cnyToUsdt;

    // স্টেপ ২: প্রফিট মার্জিন যোগ করা (যেমন: ১৩.৮৮ + ১০% লাভ = ১৫.২৬ ডলার)
    priceUSD = priceUSD * (1 + margin / 100);

    return priceUSD.toFixed(2);
};

// ৩. প্রোডাক্ট সার্চ লজিক (সব ফিল্টার + ডাইনামিক প্রাইজ)
exports.searchProducts = async (req, res) => {
    let { q, sort, min, max, minVol } = req.query;

    try {
        // ডাটাবেস থেকে লেটেস্ট সেটিংস আনা
        const settings = await Setting.findOne() || { usdtToCny: 7.2, profitMargin: 0 };

        // ফিল্টারিং এর জন্য USDT কে CNY তে কনভার্ট করে এপিআই-তে পাঠানো
        const minPriceCNY = min ? Math.floor(parseFloat(min) * settings.usdtToCny) : 0;
        const maxPriceCNY = max ? Math.ceil(parseFloat(max) * settings.usdtToCny) : 999999;
        const minimumRequiredSales = parseInt(minVol) || 0;

        const response = await axios.get(`https://${process.env.RAPIDAPI_HOST}/BatchSearchItemsFrame`, {
            params: {
                language: 'en',
                framePosition: 0,
                frameSize: 40,
                ItemTitle: q || "trending",
                OrderBy: sort || 'Popularity:Desc',
                MinPrice: minPriceCNY,
                MaxPrice: maxPriceCNY,
                MinVolume: minimumRequiredSales
            },
            headers: {
                'x-rapidapi-key': process.env.RAPIDAPI_KEY,
                'x-rapidapi-host': process.env.RAPIDAPI_HOST
            }
        });

        const content = response.data?.Result?.Items?.Items?.Content || response.data?.Result?.Items?.Content || [];

        const items = content
            .map(item => {
                const salesValue = item.FeaturedValues?.find(f => f.Name === "saleNum")?.Value || "0";
                return {
                    id: item.Id,
                    title: item.Title,
                    pic: item.MainPictureUrl,
                    // 🔥 ডাইনামিক প্রাইস ইঞ্জিন কল করা হয়েছে
                    price: calculateDynamicPrice(item.Price?.OriginalPrice, settings),
                    sales: salesValue,
                    location: item.Location?.City || "China"
                };
            })
            .filter(item => parseSalesCount(item.sales) >= minimumRequiredSales);

        res.json(items);
    } catch (error) {
        console.error("❌ Search Error:", error.message);
        res.status(500).json({ error: "Search failed" });
    }
};

// ৪. ইমেজ সার্চ লজিক (ডাইনামিক প্রাইজসহ)
exports.searchByImage = async (req, res) => {
    const { imageUrl } = req.body;
    if (!imageUrl) return res.status(400).json({ error: "Image URL required" });

    try {
        const settings = await Setting.findOne() || { usdtToCny: 7.2, profitMargin: 0 };

        const response = await axios.get(`https://${process.env.RAPIDAPI_HOST}/BatchSearchItemsFrame`, {
            params: { language: 'en', framePosition: 0, frameSize: 40, ImageUrl: imageUrl },
            headers: {
                'x-rapidapi-key': process.env.RAPIDAPI_KEY,
                'x-rapidapi-host': process.env.RAPIDAPI_HOST
            }
        });

        const result = response.data?.Result?.Items?.Items?.Content || response.data?.Result?.Items?.Content || [];

        const items = result.map(item => ({
            id: item.Id,
            title: item.Title,
            pic: item.MainPictureUrl,
            // 🔥 ডাইনামিক প্রাইস ইঞ্জিন কল করা হয়েছে
            price: calculateDynamicPrice(item.Price?.OriginalPrice, settings),
            sales: item.FeaturedValues?.find(f => f.Name === "saleNum")?.Value || "0",
            location: item.Location?.City || "China"
        }));

        res.json(items);
    } catch (error) {
        res.status(500).json({ error: "Image search failed" });
    }
};

// ৫. প্রোডাক্ট ডিটেইলস লজিক (সব ডাটা + টিয়ার প্রাইসিং)
exports.getProductDetails = async (req, res) => {
    const { id } = req.params;
    try {
        const settings = await Setting.findOne() || { usdtToCny: 7.2, profitMargin: 0 };

        const response = await axios.get(`https://${process.env.RAPIDAPI_HOST}/BatchGetItemFullInfo`, {
            params: { language: 'en', itemId: id },
            headers: {
                'x-rapidapi-key': process.env.RAPIDAPI_KEY,
                'x-rapidapi-host': process.env.RAPIDAPI_HOST
            }
        });

        const resData = response.data;
        const item = resData.Result?.Item || resData.Item || resData.Result?.Items?.Content?.[0];

        if (!item) return res.status(404).json({ error: "Product not found" });

        const uniqueSkus = [];
        const skuIds = new Set();
        (item.ConfiguredItems || []).forEach(sku => {
            if (!skuIds.has(sku.Id)) { skuIds.add(sku.Id); uniqueSkus.push(sku); }
        });

        // 🔥 টিয়ার প্রাইস (Price Ranges) ক্যালকুলেশন
        const rawRanges = item.Price?.PriceRanges || item.PriceRanges || item.QuantityRanges || [];
        const tiers = rawRanges.map(tier => ({
            min: tier.MinQuantity,
            priceUSD: calculateDynamicPrice(tier.Price?.OriginalPrice, settings)
        }));

        const salesCount = item.FeaturedValues?.find(f => f.Name === "saleNum")?.Value || "0";

        const vName = item.VendorName || item.VendorDisplayName || item.Seller?.Name || "Verified 1688 Factory";
const vId = item.VendorId || item.Seller?.Id || "";

        // ১৬৮৮ শপ লিঙ্কের জন্য সবচেয়ে নির্ভরযোগ্য পদ্ধতি
        let shopUrl = "#";
        if (vId) {
            const cleanVId = vId.replace('abb-', '');
            // যদি আইডি শুধুমাত্র নম্বর হয় তবে shop+id কাজ করে, নাহলে সরাসরি আইডি লিঙ্ক
            shopUrl = isNaN(cleanVId) ? `https://${cleanVId}.1688.com` : `https://shop${cleanVId}.1688.com`;
        }
        res.json({
            id: item.Id,
            title: item.Title,
            mainPic: item.MainPictureUrl,
            pictures: item.Pictures || [],
            priceUSD: calculateDynamicPrice(item.Price?.OriginalPrice, settings),
            attributes: item.Attributes || [],
            description: item.Description,
            
            // 🔥 সেলার ইনফো আপডেট
            vendorName: vName,
            vendorId: vId,
            vendorScore: item.VendorScore || item.Seller?.Score || "N/A",
            shopUrl: shopUrl, // সঠিক শপ লিঙ্ক
            
            location: item.Location?.State || item.Location?.City || "China",
            sales: salesCount,
            skus: uniqueSkus,
            priceRanges: tiers,
            shippingTextAir: settings.shippingTextAir,
            shippingTextSea: settings.shippingTextSea,
            brand: item.BrandName || "Generic"
        });

    } catch (error) {
        console.error("❌ Detail Error:", error.message);
        res.status(500).json({ error: "Failed to fetch details" });
    }
};