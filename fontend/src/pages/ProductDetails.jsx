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
    const navigate = useNavigate(); // রিডাইরেক্ট করার জন্য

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

    if (loading) return <div className="spinner-container"><div className="spinner"></div></div>;
    if (!product) return <h2>Product Not Found</h2>;

    // --- ক্যালকুলেশন এবং ডাটা প্রসেসিং লজিক ---
    const totalQty = Object.values(quantities).reduce((a, b) => a + b, 0);
    const moq = 3;

    // কার্টে পাঠানোর জন্য ডাটা ফরম্যাট করার ফাংশন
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
                qty: quantities[sku.Id]
            }));
    };

    // ১. Add to Cart ফাংশন (আপডেটেড)
    const handleAddToCart = () => {
        const rawItems = getSelectedItems(); // আপনার আগের ফাংশন যা আইটেম লিস্ট দেয়
        if (rawItems.length === 0) return alert("Please select quantity first!");

        // আইটেমগুলোর সাথে শিপিং মেথড যোগ করা হচ্ছে
        const itemsWithShipping = rawItems.map(item => ({
            ...item,
            shippingMethod: shippingMethod // এটি 'air' অথবা 'sea' স্টেট থেকে আসবে
        }));

        dispatch(addToCart(itemsWithShipping));
        navigate('/cart');
    };

    // ২. Buy Now ফাংশন (আপডেটেড)
    const handleBuyNow = () => {
        const rawItems = getSelectedItems();
        if (rawItems.length === 0) return alert("Please select quantity first!");

        // আইটেমগুলোর সাথে শিপিং মেথড যোগ করা হচ্ছে
        const itemsWithShipping = rawItems.map(item => ({
            ...item,
            shippingMethod: shippingMethod
        }));

        dispatch(addToCart(itemsWithShipping));
        navigate('/checkout');
    };

    return (
        <div className="container" style={{ marginTop: '20px', display: 'flex', gap: '30px', flexWrap: 'wrap' }}>

            {/* --- LEFT & MIDDLE: Images & Selection --- */}
            <div style={{ flex: 3, minWidth: '700px' }}>
                <div style={{ display: 'flex', gap: '30px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
                    <div style={{ flex: 1 }}><ImageGallery mainPic={product.mainPic} pictures={product.pictures} /></div>

                    <div style={{ flex: 1.5 }}>
                        <h1 style={{ fontSize: '18px', fontWeight: 'bold' }}>{product.title}</h1>

                        {/* Price Tiers */}
                        <div style={{ display: 'flex', gap: '10px', margin: '20px 0' }}>
                            <div style={tierBox}><strong>${product.priceUSD}</strong><br /><small>MOQ: {moq} psc</small></div>
                        </div>

                        {/* SKU List */}
                        <div style={skuList}>
                            {product.skus.map(sku => (
                                <div key={sku.Id} style={skuRow}>
                                    <img src={sku.Configurators?.[0]?.ImageUrl || product.mainPic} width="40" height="40" style={{ borderRadius: '4px' }} />
                                    <span style={{ flex: 1, fontSize: '12px', fontWeight: '500' }}>
                                        {translateChinese(sku.Configurators?.map(c => c.Value || c.Vid).join("/"))}
                                    </span>
                                    <div style={qtyInput}>
                                        <button onClick={() => setQuantities({ ...quantities, [sku.Id]: Math.max(0, (quantities[sku.Id] || 0) - 1) })} style={qBtn}>-</button>
                                        <span style={{ width: '30px', textAlign: 'center', fontWeight: 'bold' }}>{quantities[sku.Id] || 0}</span>
                                        <button onClick={() => setQuantities({ ...quantities, [sku.Id]: (quantities[sku.Id] || 0) + 1 })} style={qBtn}>+</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Seller Info & Tabs */}
                <div style={{ marginTop: '30px' }}>
                    <SellerRating vendor={product.vendor} score={18} />
                    <div style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', borderBottom: '1px solid #eee' }}>
                            {['spec', 'description', 'seller'].map(t => (
                                <button key={t} onClick={() => setActiveTab(t)} style={tabStyle(activeTab === t)}>{t}</button>
                            ))}
                        </div>
                        <div style={{ padding: '20px' }}>
                            {activeTab === 'spec' && <SpecTable attributes={product.attributes} />}
                            {activeTab === 'description' && <ProductDesc html={product.description} />}
                            {activeTab === 'seller' && <SellerInfo vendor={product.vendor} location={product.location} />}
                        </div>
                    </div>
                </div>
            </div>

            {/* --- RIGHT SIDEBAR: Calculator & Actions --- */}
            <div style={{ flex: 1, minWidth: '300px' }}>
                <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #eee', position: 'sticky', top: '90px' }}>

                    <ShippingCalculator
                        totalQty={totalQty}
                        unitPrice={product?.priceUSD}
                        shippingMethod={shippingMethod}
                        setShippingMethod={setShippingMethod}
                    />

                    {/* Action Buttons */}
                    <div style={{ marginTop: '20px' }}>
                        <button
                            disabled={totalQty < moq}
                            style={{ ...btnStyle, backgroundColor: totalQty < moq ? '#ccc' : '#008296' }}
                            onClick={handleAddToCart}
                        >
                            Add to Cart
                        </button>

                        <button
                            disabled={totalQty < moq}
                            style={{ ...btnStyle, backgroundColor: totalQty < moq ? '#ccc' : '#ff6a00', marginTop: '10px' }}
                            onClick={handleBuyNow}
                        >
                            Buy Now
                        </button>

                        {totalQty < moq && (
                            <p style={{ color: 'red', fontSize: '11px', textAlign: 'center', marginTop: '10px' }}>
                                ⚠️ Minimum order quantity {moq} pieces required.
                            </p>
                        )}
                    </div>

                    <Suggestions />
                </div>
            </div>

        </div>
    );
};

// --- Styles (আপনার আগেরগুলোই রাখা হয়েছে) ---
const tierBox = { padding: '10px 20px', border: '1px solid #ff6a00', borderRadius: '5px', textAlign: 'center', background: '#fff7f2' };
const skuList = { maxHeight: '400px', overflowY: 'auto', marginTop: '20px', border: '1px solid #f4f4f4', padding: '10px', borderRadius: '8px' };
const skuRow = { display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0', borderBottom: '1px solid #eee' };
const qtyInput = { display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden' };
const qBtn = { padding: '5px 12px', border: 'none', background: '#f4f4f4', cursor: 'pointer' };
const btnStyle = { width: '100%', padding: '15px', border: 'none', borderRadius: '5px', color: '#fff', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px', transition: '0.3s' };
const tabStyle = (active) => ({ padding: '15px 25px', border: 'none', background: active ? '#fff' : '#f9f9f9', color: active ? '#ff6a00' : '#666', borderBottom: active ? '3px solid #ff6a00' : 'none', cursor: 'pointer', fontWeight: 'bold', textTransform: 'capitalize' });

export default ProductDetails;