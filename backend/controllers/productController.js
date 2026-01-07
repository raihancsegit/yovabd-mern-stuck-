const axios = require('axios');

// ১. সেলস ভলিউমকে সংখ্যায় রূপান্তর করার ফাংশন (Internal Helper)
const parseSalesCount = (s) => {
    if (!s) return 0;
    let str = s.toString();
    // যদি চাইনিজ 万 থাকে (যেমন: 2.1万)
    if (str.includes('万')) {
        return parseFloat(str.replace('万', '')) * 10000;
    }
    // শুধু সংখ্যা বের করা
    return parseInt(str.replace(/[^0-9]/g, '')) || 0;
};

// ১. প্রোডাক্ট সার্চ লজিক (আপনার আগের কোড)
// ২. প্রোডাক্ট সার্চ লজিক (FILTERING FIXED)
exports.searchProducts = async (req, res) => {
    let { q, sort, min, max, minVol } = req.query;

    const USDT_TO_CNY = 7.2;
    const minPriceCNY = min ? Math.floor(parseFloat(min) * USDT_TO_CNY) : 0;
    const maxPriceCNY = max ? Math.ceil(parseFloat(max) * USDT_TO_CNY) : 999999;
    const minimumRequiredSales = parseInt(minVol) || 0;

    try {
        const response = await axios.get(`https://${process.env.RAPIDAPI_HOST}/BatchSearchItemsFrame`, {
            params: {
                language: 'en',
                framePosition: 0,
                frameSize: 40,
                ItemTitle: q,
                OrderBy: sort || 'Popularity:Desc',
                MinPrice: minPriceCNY,
                MaxPrice: maxPriceCNY,
                MinVolume: minimumRequiredSales // এপিআই-তে পাঠানো হচ্ছে
            },
            headers: {
                'x-rapidapi-key': process.env.RAPIDAPI_KEY,
                'x-rapidapi-host': process.env.RAPIDAPI_HOST
            }
        });

        const content = response.data?.Result?.Items?.Items?.Content || response.data?.Result?.Items?.Content || [];

        // ৩. ম্যাপ করা এবং ম্যানুয়ালি ফিল্টার করা (Double Layer Security)
        const items = content
            .map(item => {
                const salesValue = item.FeaturedValues?.find(f => f.Name === "saleNum")?.Value || "0";
                return {
                    id: item.Id,
                    title: item.Title,
                    pic: item.MainPictureUrl,
                    price: item.Price?.ConvertedPriceList?.Internal?.Price || 0,
                    sales: salesValue,
                    location: item.Location?.City || "China"
                };
            })
            // 🔥 এই ফিল্টারটি নিশ্চিত করবে যে শুধুমাত্র আপনার চাওয়া সেলস কাউন্ট ওয়ালা প্রোডাক্টই যাবে
            .filter(item => parseSalesCount(item.sales) >= minimumRequiredSales);

        console.log(`✅ After filtering, YouvaBD found ${items.length} perfect items.`);
        res.json(items);

    } catch (error) {
        console.error("❌ Search Error:", error.message);
        res.status(500).json({ error: "Search failed" });
    }
};
// ২. ইমেজ সার্চ লজিক (নতুন যোগ করা হয়েছে)
exports.searchByImage = async (req, res) => {
    const { imageUrl } = req.body;
    if (!imageUrl) return res.status(400).json({ error: "Image URL required" });

    try {
        console.log(`🔎 Image Search: Sending URL to 1688 -> ${imageUrl}`);

        const response = await axios.get(`https://${process.env.RAPIDAPI_HOST}/BatchSearchItemsFrame`, {
            params: {
                language: 'en',
                framePosition: 0,
                frameSize: 40,
                ImageUrl: imageUrl // এই এন্ডপয়েন্টে ছবি দিয়ে সার্চ করার প্যারামিটার
            },
            headers: {
                'x-rapidapi-key': process.env.RAPIDAPI_KEY,
                'x-rapidapi-host': process.env.RAPIDAPI_HOST
            }
        });

        // রেসপন্স ডাটা হ্যান্ডলিং
        const result = response.data?.Result?.Items?.Items?.Content || response.data?.Result?.Items?.Content || [];

        const items = result.map(item => ({
            id: item.Id,
            title: item.Title,
            pic: item.MainPictureUrl,
            price: item.Price?.ConvertedPriceList?.Internal?.Price || 0,
            sales: item.FeaturedValues?.find(f => f.Name === "saleNum")?.Value || "0",
            location: item.Location?.City || "China"
        }));

        console.log(`✅ Success: Found ${items.length} matching products.`);
        res.json(items);

    } catch (error) {
        console.error("❌ Image Search Error:", error.response?.data || error.message);
        res.status(500).json({ error: "Image search failed on server side." });
    }
};

// ৩. প্রোডাক্ট ডিটেইলস লজিক (আপনার আগের কোড)
exports.getProductDetails = async (req, res) => {
    const { id } = req.params;
    try {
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
            if (!skuIds.has(sku.Id)) {
                skuIds.add(sku.Id);
                uniqueSkus.push(sku);
            }
        });

        const rawRanges = item.Price?.PriceRanges || item.PriceRanges || item.QuantityRanges || [];
        const tiers = rawRanges.map(tier => ({
            min: tier.MinQuantity,
            priceUSD: tier.Price?.ConvertedPriceList?.Internal?.Price || (tier.Price?.OriginalPrice / 7).toFixed(2)
        }));

        const salesCount = item.FeaturedValues?.find(f => f.Name === "saleNum")?.Value ||
            item.FeaturedValues?.find(f => f.Name === "SalesInLast30Days")?.Value || "0";

        res.json({
            id: item.Id,
            title: item.Title,
            mainPic: item.MainPictureUrl,
            pictures: item.Pictures || [],
            priceUSD: item.Price?.ConvertedPriceList?.Internal?.Price || item.Price?.OriginalPrice || "0.00",
            attributes: item.Attributes || [],
            description: item.Description,
            vendor: item.VendorName,
            vendorScore: item.VendorScore,
            location: item.Location?.State || item.Location?.City || "China",
            sales: salesCount,
            skus: uniqueSkus,
            priceRanges: tiers,
            brand: item.BrandName || "Generic"
        });

    } catch (error) {
        res.status(500).json({ error: "Failed to fetch details" });
    }
};