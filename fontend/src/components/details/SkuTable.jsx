import React, { useState } from 'react';
import { useDispatch } from 'react-redux'; // Redux Dispatcher
import { addToCart } from '../../store/cartSlice'; // Cart Action
import { translateChinese } from '../../utils/helpers';

const SkuTable = ({ skus, productInfo }) => {
    const [quantities, setQuantities] = useState({});
    const dispatch = useDispatch();

    if (!skus || skus.length === 0) {
        return <p style={{ padding: '20px', color: '#888' }}>No variations found.</p>;
    }

    const handleQtyChange = (id, delta, stock) => {
        setQuantities((prev) => {
            const currentQty = prev[id] || 0;
            const newQty = Math.max(0, Math.min(stock, currentQty + delta));
            return { ...prev, [id]: newQty };
        });
    };

    // --- টোটাল ক্যালকুলেশন লজিক ---
    let totalItems = 0;
    let totalUSD = 0;

    skus.forEach(sku => {
        const qty = quantities[sku.Id] || 0;
        const unitPrice = parseFloat(sku.Price?.ConvertedPriceList?.Internal?.Price || sku.Price?.OriginalPrice || 0);
        totalItems += qty;
        totalUSD += (qty * unitPrice);
    });

    // --- কার্টে যোগ করার ফাংশন ---
    const handleAddToCart = () => {
        const selectedItems = skus
            .filter(sku => quantities[sku.Id] > 0)
            .map(sku => ({
                productId: productInfo.id,
                skuId: sku.Id,
                title: productInfo.title,
                pic: sku.Configurators?.[0]?.ImageUrl || productInfo.mainPic,
                variation: translateChinese(sku.Configurators?.map(c => c.Value || c.Vid).join(" / ")),
                price: parseFloat(sku.Price?.ConvertedPriceList?.Internal?.Price || sku.Price?.OriginalPrice || 0),
                qty: quantities[sku.Id]
            }));

        if (selectedItems.length > 0) {
            dispatch(addToCart(selectedItems)); // রেডক্স স্টোরে পাঠানো হচ্ছে
            alert("Success! " + selectedItems.length + " variation(s) added to cart.");
            setQuantities({}); // কার্টে যোগ করার পর ইনপুটগুলো রিসেট করা
        } else {
            alert("Please select at least one item quantity first!");
        }
    };

    return (
        <div style={{ marginTop: '25px' }}>
            <div style={{ border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                    <thead>
                        <tr style={{ background: '#fafafa', borderBottom: '2px solid #eee', color: '#666' }}>
                            <th style={{ padding: '12px 15px', textAlign: 'left' }}>Color / Size</th>
                            <th style={{ padding: '12px 15px', textAlign: 'center' }}>Unit Price</th>
                            <th style={{ padding: '12px 15px', textAlign: 'center' }}>Quantity</th>
                            <th style={{ padding: '12px 15px', textAlign: 'right' }}>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {skus.map((sku) => {
                            const variationName = translateChinese(sku.Configurators?.map(c => c.Value || c.Vid || c.OriginalValue).join(" / "));
                            const skuId = sku.Id;
                            const stock = sku.Quantity;
                            const unitPrice = parseFloat(sku.Price?.ConvertedPriceList?.Internal?.Price || sku.Price?.OriginalPrice || 0);
                            const subTotal = (quantities[skuId] || 0) * unitPrice;
                            const variationImg = sku.Configurators?.[0]?.ImageUrl;

                            return (
                                <tr key={skuId} style={{ borderBottom: '1px solid #f5f5f5', backgroundColor: quantities[skuId] > 0 ? '#fffcf9' : '#fff' }}>
                                    <td style={{ padding: '10px 15px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            {variationImg && <img src={variationImg} width="35" height="35" style={{ borderRadius: '3px', objectFit: 'cover' }} alt="" />}
                                            <div>
                                                <div style={{ fontWeight: '600', color: '#333' }}>{variationName}</div>
                                                <small style={{ color: '#999' }}>Stock: {stock}</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ textAlign: 'center', color: '#666', fontWeight: '500' }}>
                                        ${unitPrice.toFixed(2)}
                                    </td>
                                    <td style={{ textAlign: 'center' }}>
                                        <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px', background: '#fff' }}>
                                            <button onClick={() => handleQtyChange(skuId, -1, stock)} style={btnStyle}> - </button>
                                            <span style={{ width: '35px', textAlign: 'center', fontWeight: 'bold' }}>{quantities[skuId] || 0}</span>
                                            <button onClick={() => handleQtyChange(skuId, 1, stock)} style={{ ...btnStyle, color: '#ff6a00' }}> + </button>
                                        </div>
                                    </td>
                                    <td style={{ padding: '10px 15px', textAlign: 'right', fontWeight: 'bold', color: quantities[skuId] > 0 ? '#ff6a00' : '#ccc' }}>
                                        ${subTotal.toFixed(2)}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                {/* ফুটার সামারি */}
                <div style={{ padding: '20px', backgroundColor: '#fdf7f2', borderTop: '2px solid #ff6a00', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ color: '#555' }}>
                        Total Selected Items: <strong style={{ color: '#333', fontSize: '16px' }}>{totalItems}</strong>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <span style={{ color: '#666', marginRight: '10px', fontSize: '14px' }}>Total Amount:</span>
                        <span style={{ color: '#ff6a00', fontSize: '24px', fontWeight: '900' }}>
                            ${totalUSD.toFixed(2)} <small style={{ fontSize: '12px' }}>USDT</small>
                        </span>
                    </div>
                </div>
            </div>

            {/* 🔥 ADD TO CART BUTTON (SkyBuy Style) */}
            <button
                onClick={handleAddToCart}
                disabled={totalItems === 0}
                style={{
                    width: '100%',
                    marginTop: '20px',
                    padding: '16px',
                    backgroundColor: totalItems > 0 ? '#ff6a00' : '#ccc',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    cursor: totalItems > 0 ? 'pointer' : 'not-allowed',
                    transition: '0.3s',
                    boxShadow: '0 4px 15px rgba(255,106,0,0.3)'
                }}
            >
                ADD TO CART (${totalUSD.toFixed(2)} USDT)
            </button>
        </div>
    );
};

const btnStyle = { padding: '3px 10px', border: 'none', background: '#f0f0f0', cursor: 'pointer', fontSize: '16px' };

export default SkuTable;