import { Link } from 'react-router-dom';
import { formatSales } from '../utils/helpers';

const ProductCard = ({ product }) => {
    return (
        <Link to={`/product/${product.id}`} className="card group flex flex-col no-underline overflow-hidden">
            <div className="relative pt-[100%] overflow-hidden bg-gray-100">
                <img src={product.pic} className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="p-3 flex flex-col flex-1">
                <h3 className="text-xs md:text-sm font-medium text-gray-800 h-10 line-clamp-2 mb-2">{product.title}</h3>
                <div className="mt-auto">
                    <div className="text-primary text-lg font-black">$ {parseFloat(product.price).toFixed(2)}</div>
                    <div className="flex justify-between items-center text-[10px] text-gray-500 mt-1">
                        <span>🔥 {formatSales(product.sales)} Sold</span>
                        <span>📍 {product.location}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};
export default ProductCard;