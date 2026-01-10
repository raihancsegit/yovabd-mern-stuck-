import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { translateChinese } from '../../utils/helpers';

const SkuTable = ({ skus, productInfo }) => {
    const [quantities, setQuantities] = useState({});
    const dispatch = useDispatch();

    if (!skus || skus.length === 0) {
        return <div className="p-10 text-center text-gray-400 font-bold uppercase tracking-widest text-xs">No variations found.</div>;
    }

    const handleQtyChange = (id, delta, stock) => {
        setQuantities((prev) => {
            const currentQty = prev[id] || 0;
            const newQty = Math.max(0, Math.min(stock, currentQty + delta));
            return { ...prev, [id]: newQty };
        });
    };

    let totalItems = 0;
    let totalUSD = 0;

    skus.forEach(sku => {
        const qty = quantities[sku.Id] || 0;
        const unitPrice = parseFloat(sku.Price?.ConvertedPriceList?.Internal?.Price || sku.Price?.OriginalPrice || 0);
        totalItems += qty;
        totalUSD += (qty * unitPrice);
    });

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
            dispatch(addToCart(selectedItems));
            alert("Success! Added to cart.");
            setQuantities({});
        } else {
            alert("Please select at least one quantity!");
        }
    };

    return (
        <div className="mt-8">
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                <th className="p-4 text-left">Color / Size</th>
                                <th className="p-4 text-center">Unit Price</th>
                                <th className="p-4 text-center">Quantity</th>
                                <th className="p-4 text-right">Subtotal</th>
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
                                    <tr key={skuId} className={`border-b border-gray-50 transition-colors ${quantities[skuId] > 0 ? 'bg-orange-50/30' : 'hover:bg-gray-50'}`}>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                {variationImg && <img src={variationImg} className="w-10 h-10 rounded-lg object-cover shadow-sm border border-white" alt="v" />}
                                                <div>
                                                    <div className="text-xs font-bold text-gray-800">{variationName}</div>
                                                    <div className="text-[10px] text-gray-400 font-medium">Stock: {stock}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4 text-center text-xs font-bold text-gray-600">${unitPrice.toFixed(2)}</td>
                                        <td className="p-4 text-center">
                                            <div className="inline-flex items-center border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden h-8">
                                                <button onClick={() => handleQtyChange(skuId, -1, stock)} className="px-3 bg-gray-50 hover:bg-gray-100 transition-colors text-lg font-medium">-</button>
                                                <span className="w-8 text-center text-xs font-black text-gray-800">{quantities[skuId] || 0}</span>
                                                <button onClick={() => handleQtyChange(skuId, 1, stock)} className="px-3 bg-gray-50 hover:bg-gray-100 transition-colors text-primary text-lg font-medium">+</button>
                                            </div>
                                        </td>
                                        <td className="p-4 text-right font-black text-sm text-gray-800">
                                            <span className={quantities[skuId] > 0 ? 'text-primary' : 'text-gray-300'}>
                                                ${subTotal.toFixed(2)}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Footer Summary Bar */}
                <div className="p-5 bg-primary/5 border-t-2 border-primary flex justify-between items-center">
                    <div className="text-xs font-black text-gray-500 uppercase tracking-widest">
                        Total Items: <span className="text-gray-800 text-sm ml-1">{totalItems}</span>
                    </div>
                    <div className="text-right">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-3">Grand Total:</span>
                        <span className="text-2xl font-black text-primary leading-none">${totalUSD.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            {/* ADD TO CART BUTTON */}
            <button
                onClick={handleAddToCart}
                disabled={totalItems === 0}
                className={`w-full mt-6 py-5 rounded-2xl font-black text-lg shadow-xl uppercase tracking-tighter transition-all active:scale-95 ${totalItems > 0
                    ? 'bg-primary text-white hover:bg-orange-600 shadow-orange-900/20'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                    }`}
            >
                Add to Cart (${totalUSD.toFixed(2)} USDT)
            </button>
        </div>
    );
};

export default SkuTable;