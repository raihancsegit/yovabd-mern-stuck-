const axios = require('axios');

// ১. প্রোডাক্ট সার্চ লজিক
exports.searchProducts = async (req, res) => {
    // q: keyword, sort: sorting option, min: min price, max: max price
    const { q, sort, min, max } = req.query;

    if (!q) return res.status(400).json({ error: "Query required" });

    try {
        const response = await axios.get(`https://${process.env.RAPIDAPI_HOST}/BatchSearchItemsFrame`, {
            params: {
                language: 'en',
                framePosition: 0,
                frameSize: 40,
                ItemTitle: q,
                OrderBy: sort || 'Popularity:Desc', // Default sorting
                MinPrice: min || 0,
                MaxPrice: max || 999999
            },
            headers: {
                'x-rapidapi-key': process.env.RAPIDAPI_KEY,
                'x-rapidapi-host': process.env.RAPIDAPI_HOST
            }
        });

        const content = response.data?.Result?.Items?.Items?.Content || response.data?.Result?.Items?.Content || [];

        const items = content.map(item => ({
            id: item.Id,
            title: item.Title,
            pic: item.MainPictureUrl,
            price: item.Price?.ConvertedPriceList?.Internal?.Price || 0,
            sales: item.FeaturedValues?.find(f => f.Name === "saleNum")?.Value || "0",
            location: item.Location?.City || "China"
        }));

        res.json(items);
    } catch (error) {
        res.status(500).json({ error: "Search failed" });
    }
};

// ২. প্রোডাক্ট ডিটেইলস লজিক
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

        // ডুপ্লিকেট এসকিউ আইডি রিমুভ করা
        const uniqueSkus = [];
        const skuIds = new Set();
        (item.ConfiguredItems || []).forEach(sku => {
            if (!skuIds.has(sku.Id)) {
                skuIds.add(sku.Id);
                uniqueSkus.push(sku);
            }
        });

        // প্রাইজ রেঞ্জ বের করার লজিক
        const rawRanges = item.Price?.PriceRanges || item.PriceRanges || item.QuantityRanges || [];
        const tiers = rawRanges.map(tier => ({
            min: tier.MinQuantity,
            priceUSD: tier.Price?.ConvertedPriceList?.Internal?.Price || (tier.Price?.OriginalPrice / 7).toFixed(2)
        }));

        // সেলস এবং লোকেশন বের করা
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
        console.error("❌ Detail Error:", error.message);
        res.status(500).json({ error: "Failed to fetch details" });
    }
};