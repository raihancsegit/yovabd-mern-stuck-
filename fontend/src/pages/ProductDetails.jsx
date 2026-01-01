import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import SpecTable from '../components/details/SpecTable';
import ProductDesc from '../components/details/ProductDesc';
import SellerInfo from '../components/details/SellerInfo';
import SkuTable from '../components/details/SkuTable';
import ImageGallery from '../components/details/ImageGallery';
import PriceTiers from '../components/details/PriceTiers';

import { formatSales } from '../utils/helpers';
import api from '../api/config';
const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('description');

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            try {
                const res = await api.get(`/details/${id}`);
                setProduct(res.data);
            } catch (err) { console.error(err); }
            setLoading(false);
        };
        fetchDetails();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) return <div style={{ textAlign: 'center', marginTop: '100px' }}><div className="spinner"></div></div>;
    if (!product) return <h2>Product Not Found</h2>;

    return (
        <div className="container" style={{ marginTop: '30px', paddingBottom: '100px' }}>

            {/* Top Section: Gallery + Basic Info */}
            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>

                {/* Gallery Component */}
                <ImageGallery mainPic={product.mainPic} pictures={product.pictures} />

                <div style={{ flex: '1.5', minWidth: '350px' }}>
                    <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#333', lineHeight: '1.4' }}>{product.title}</h1>
                    <p style={{ color: '#888', fontSize: '13px', margin: '10px 0' }}>ID: {product.id} | Location: {product.location}</p>

                    {product.priceRanges && product.priceRanges.length > 0 ? (
                        <PriceTiers tiers={product.priceRanges} />
                    ) : (
                        <div style={{ padding: '15px', background: '#f9f9f9', borderRadius: '8px', marginBottom: '20px' }}>
                            <p style={{ margin: 0, fontWeight: 'bold' }}>Price: $ {product.priceUSD} USDT (Fixed Price)</p>
                        </div>
                    )}

                    <div style={{ background: '#fff7f2', padding: '20px', borderRadius: '10px', margin: '20px 0' }}>
                        <h2 style={{ color: '#ff6a00', fontSize: '36px', margin: 0 }}>$ {product.priceUSD} <span style={{ fontSize: '16px' }}>USDT</span></h2>
                        <p style={{ color: '#27ae60', fontWeight: 'bold', marginTop: '10px' }}>
                            🔥 {formatSales(product.sales)} Sold | 📍 {product.location}
                        </p>
                        <p style={{ fontSize: '13px', color: '#666', marginTop: '5px' }}>Premium Quality from 1688 Verified Factory</p>
                    </div>

                    {/* SKU Variations Table Component */}
                    <SkuTable
                        skus={product.skus}
                        productInfo={{
                            id: product.id,
                            title: product.title,
                            mainPic: product.mainPic
                        }}
                    />
                </div>
            </div>

            {/* Tabs Section */}
            <div style={{ marginTop: '40px', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', borderBottom: '1px solid #eee', background: '#fafafa' }}>
                    {['description', 'specification', 'seller'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                padding: '15px 30px', cursor: 'pointer', border: 'none',
                                backgroundColor: activeTab === tab ? '#fff' : 'transparent',
                                color: activeTab === tab ? '#ff6a00' : '#666',
                                fontWeight: 'bold',
                                borderBottom: activeTab === tab ? '3px solid #ff6a00' : 'none',
                                textTransform: 'uppercase', fontSize: '14px'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div style={{ padding: '30px' }}>
                    {activeTab === 'description' && <ProductDesc html={product.description} />}
                    {activeTab === 'specification' && <SpecTable attributes={product.attributes} />}
                    {activeTab === 'seller' && <SellerInfo vendor={product.vendor} score={product.vendorScore} location={product.location} />}
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;