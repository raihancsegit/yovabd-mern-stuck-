import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../api/config';
import { addToCart } from '../store/cartSlice';
import ImageGallery from '../components/details/ImageGallery';
import SpecTable from '../components/details/SpecTable';
import ProductDesc from '../components/details/ProductDesc';
import SellerInfo from '../components/details/SellerInfo';
import SellerRating from '../components/details/SellerRating';
import Suggestions from '../components/details/Suggestions';
import { translateChinese } from '../utils/helpers';
import ShippingCalculator from '../components/details/ShippingCalculator';

const ProductDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('spec');
    const [quantities, setQuantities] = useState({});
    const [shippingMethod, setShippingMethod] = useState('air');

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const res = await api.get(`/details/${id}`);
                setProduct(res.data);
            } catch (err) { console.error(err); }
            finally { setLoading(false); }
        };
        fetchDetails();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) return (
        <div className="flex justify-center items-center h-[80vh]">
            <div className="spinner"></div>
        </div>
    );

    if (!product) return (
        <div className="container text-center py-20">
            <h2 className="text-2xl font-bold text-gray-600">Product Not Found</h2>
        </div>
    );

    const totalQty = Object.values(quantities).reduce((a, b) => a + b, 0);
    const moq = 3;

    // কার্টে পাঠানোর ডাটা ফরম্যাট
    const getSelectedItems = () => {
        return product.skus
            .filter(sku => quantities[sku.Id] > 0)
            .map(sku => ({
                productId: product.id,
                skuId: sku.Id,
                title: product.title,
                pic: sku.Configurators?.[0]?.ImageUrl || product.mainPic,
                variation: translateChinese(sku.Configurators?.map(c => c.Value || c.Vid).join(" / ")),
                price: parseFloat(product.priceUSD),
                qty: quantities[sku.Id],
                shippingMethod: shippingMethod
            }));
    };

    const handleAddToCart = () => {
        const items = getSelectedItems();
        if (items.length === 0) return alert("Please select quantity first!");
        dispatch(addToCart(items));
        navigate('/cart');
    };

    const handleBuyNow = () => {
        const items = getSelectedItems();
        if (items.length === 0) return alert("Please select quantity first!");
        dispatch(addToCart(items));
        navigate('/checkout');
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-12">
            <div className="container grid grid-cols-1 lg:grid-cols-4 gap-8 pt-6">

                {/* --- LEFT & MIDDLE COLUMN (3/4 Width) --- */}
                <div className="lg:col-span-3 space-y-6">

                    {/* Main Selection Area */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8">
                        {/* Image Gallery */}
                        <div className="w-full md:w-1/3">
                            <ImageGallery mainPic={product.mainPic} pictures={product.pictures} />
                        </div>

                        {/* Product Selection */}
                        <div className="w-full md:w-2/3">
                            <h1 className="text-lg md:text-xl font-black text-gray-800 leading-tight mb-4">
                                {product.title}
                            </h1>


                            {/* Price Tiers */}
                            <div className="flex gap-4 mb-6">
                                <div className="bg-orange-50 border border-primary p-4 rounded-xl text-center flex-1 shadow-sm">
                                    <div className="text-2xl font-black text-primary leading-none">${product.priceUSD}</div>
                                    <div className="text-[10px] text-orange-400 font-bold uppercase mt-1 tracking-wider">
                                        MOQ: {moq} Pieces
                                    </div>
                                </div>
                                <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl text-center flex-1">
                                    <div className="text-sm font-bold text-gray-400">Wholesale Ready</div>
                                    <div className="text-[10px] text-gray-400 uppercase mt-1">Direct from Factory</div>
                                </div>
                            </div>

                            {/* SKU Variations List */}
                            <div className="max-h-[450px] overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Available Variations:</p>
                                {product.skus.map(sku => (
                                    <div key={sku.Id} className="flex items-center gap-4 p-3 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors group">
                                        <img
                                            src={sku.Configurators?.[0]?.ImageUrl || product.mainPic}
                                            className="w-12 h-12 rounded-lg object-cover shadow-sm border border-white"
                                            alt="sku"
                                        />
                                        <div className="flex-1">
                                            <div className="text-xs font-bold text-gray-700 leading-tight">
                                                {translateChinese(sku.Configurators?.map(c => c.Value || c.Vid).join("/"))}
                                            </div>
                                            <div className="text-[10px] text-gray-400 mt-0.5">Stock: {sku.Quantity}</div>
                                        </div>
                                        {/* Quantity Selector */}
                                        <div className="flex items-center border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden h-9">
                                            <button
                                                onClick={() => setQuantities({ ...quantities, [sku.Id]: Math.max(0, (quantities[sku.Id] || 0) - 1) })}
                                                className="px-3 bg-gray-50 hover:bg-gray-100 text-lg font-medium transition-colors"
                                            >-</button>
                                            <span className="w-10 text-center text-sm font-black text-gray-800">
                                                {quantities[sku.Id] || 0}
                                            </span>
                                            <button
                                                onClick={() => setQuantities({ ...quantities, [sku.Id]: (quantities[sku.Id] || 0) + 1 })}
                                                className="px-3 bg-gray-50 hover:bg-gray-100 text-primary text-lg font-medium transition-colors"
                                            >+</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Seller Rating Section */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <SellerRating vendor={product.vendor} score={18} />
                    </div>

                    {/* Tabs Section (Specification, Description, Seller) */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="flex bg-gray-50 border-b border-gray-100 overflow-x-auto no-scrollbar">
                            {[
                                { id: 'spec', label: 'Specification' },
                                { id: 'description', label: 'Description' },
                                { id: 'seller', label: 'Seller Info' }
                            ].map(t => (
                                <button
                                    key={t.id}
                                    onClick={() => setActiveTab(t.id)}
                                    className={`px-8 py-4 text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === t.id
                                            ? 'bg-white text-primary border-b-4 border-primary'
                                            : 'text-gray-400 hover:text-gray-600'
                                        }`}
                                >
                                    {t.label}
                                </button>
                            ))}
                        </div>
                        <div className="p-6 md:p-8">
                            {activeTab === 'spec' && <SpecTable attributes={product.attributes} />}
                            {activeTab === 'description' && <ProductDesc html={product.description} />}
                            {/* ProductDetails.jsx এর ভেতর Seller Info ট্যাব কন্টেন্ট */}
{activeTab === 'seller' && (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-5 mb-8">
            <div className="w-16 h-16 bg-orange-50 text-primary rounded-2xl flex items-center justify-center text-3xl shadow-sm">
                🏢
            </div>
            <div>
                <h3 className="text-xl font-black text-gray-800">{product.vendorName}</h3>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Verified 1688 Global Supplier</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <span className="text-[10px] font-black text-gray-400 uppercase block mb-1">Store Rating</span>
                <strong className="text-primary text-lg">{product.vendorScore} / 20</strong>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <span className="text-[10px] font-black text-gray-400 uppercase block mb-1">Main Location</span>
                <strong className="text-gray-800 text-sm">{product.location}</strong>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <span className="text-[10px] font-black text-gray-400 uppercase block mb-1">Item ID</span>
                <strong className="text-gray-800 text-sm truncate">{product.id}</strong>
            </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
            <a 
                href={product.shopUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 bg-secondary text-white text-center py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-opacity-90 transition-all shadow-lg shadow-cyan-900/10 no-underline"
            >
                Visit Original Shop ↗
            </a>
            <button className="flex-1 bg-zinc-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all">
                Contact Agent
            </button>
        </div>
    </div>
)}
                        </div>
                    </div>
                </div>

                {/* --- RIGHT SIDEBAR COLUMN (1/4 Width) --- */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 space-y-6">
                        {/* Calculator Card */}
                        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                            <ShippingCalculator
                                totalQty={totalQty}
                                unitPrice={product?.priceUSD}
                                shippingMethod={shippingMethod}
                                setShippingMethod={setShippingMethod}
                            />

                            {/* Action Buttons */}
                            <div className="mt-6 space-y-3">
                                <button
                                    disabled={totalQty < moq}
                                    onClick={handleAddToCart}
                                    className={`w-full py-4 rounded-xl font-black text-base uppercase tracking-tighter shadow-lg transition-all active:scale-95 ${totalQty < moq
                                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                                            : 'bg-secondary text-white hover:bg-opacity-90 shadow-cyan-900/20'
                                        }`}
                                >
                                    Add to Cart
                                </button>

                                <button
                                    disabled={totalQty < moq}
                                    onClick={handleBuyNow}
                                    className={`w-full py-4 rounded-xl font-black text-base uppercase tracking-tighter shadow-lg transition-all active:scale-95 ${totalQty < moq
                                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                                            : 'bg-primary text-white hover:bg-orange-600 shadow-orange-900/20'
                                        }`}
                                >
                                    Buy Now
                                </button>

                                {totalQty < moq && (
                                    <p className="text-[10px] text-red-500 font-bold text-center bg-red-50 py-2 rounded-lg border border-red-100">
                                        ⚠️ Minimum order {moq} units required.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Side Suggestions Card */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <Suggestions />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProductDetails;