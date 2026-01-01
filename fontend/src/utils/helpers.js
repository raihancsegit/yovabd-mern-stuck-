/**
 * চাইনিজ সেলস ভলিউম ফরম্যাট করে (万 -> K+)
 */
export const formatSales = (salesStr) => {
    if (!salesStr || typeof salesStr !== 'string') return salesStr || "0";

    // যদি চাইনিজ চিহ্ন '万' থাকে
    if (salesStr.includes('万')) {
        const number = parseFloat(salesStr.replace('万', ''));
        const converted = number * 10000;

        // ২১০০০ কে '21.0K+' হিসেবে দেখানোর জন্য
        return converted >= 1000 ? (converted / 1000).toFixed(1) + "K+" : converted;
    }

    return salesStr; // যদি সাধারণ সংখ্যা থাকে
};

/**
 * কারেন্সি ফরম্যাট করে (১০০০ -> ১,০০০.০০)
 */
export const formatCurrency = (amount) => {
    if (!amount) return "0.00";
    return parseFloat(amount).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
};

// চাইনিজ ডিকশনারি - নতুন শব্দ যোগ করা হয়েছে
const translationMap = {
    // --- রঙ এবং শেড ---
    "白色": "White",
    "黑色": "Black",
    "红色": "Red",
    "蓝色": "Blue",
    "黄色": "Yellow",
    "绿色": "Green",
    "灰色": "Grey",
    "粉色": "Pink",
    "紫色": "Purple",
    "橙色": "Orange",
    "米色": "Beige",
    "咖啡色": "Coffee",
    "浅": "Light ", // আপনার "浅Blue" ফিক্স করবে
    "深": "Dark ",
    "米": "Beige ",

    // --- সাইজ এবং ফিটিং ---
    "均码": "One Size",
    "均": "Universal ", // আপনার "均Size" ফিক্স করবে
    "码": "Size",
    "大码": "Plus Size",
    "中码": "Medium Size",
    "小码": "Small Size",
    "常规": "Regular",
    "宽松": "Loose",
    "修身": "Slim Fit",

    // --- জেন্ডার এবং বয়স ---
    "男": "Men",
    "女": "Women",
    "儿童": "Kids",
    "款": "Style",

    // --- পোশাকের ধরন ---
    "短袖": "Short Sleeve",
    "长袖": "Long Sleeve",
    "无袖": "Sleeveless",
    "纯色": "Solid Color",
    "印花": "Printed",
    "斤": "kg (approx)",
    "套装": "Set/Suit",

    // --- ঋতু ---
    "夏季": "Summer",
    "秋季": "Autumn",
    "冬季": "Winter",
    "春季": "Spring",
    "新款": "New Style"
};

/**
 * চাইনিজ টেক্সটকে ইংরেজিতে ম্যাপ করে
 */
export const translateChinese = (text) => {
    if (!text || typeof text !== 'string') return text;

    let translated = text;

    // ডিকশনারি অনুযায়ী রিপ্লেস করবে
    Object.keys(translationMap).forEach(key => {
        const regex = new RegExp(key, "g");
        translated = translated.replace(regex, translationMap[key]);
    });

    // চাইনিজ ব্র্যাকেট ক্লিন করা এবং এক্সট্রা স্পেস কমানো
    return translated
        .replace(/（/g, ' (')
        .replace(/）/g, ') ')
        .replace(/\s+/g, ' ')
        .trim();
};