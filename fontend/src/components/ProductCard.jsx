import { Link } from 'react-router-dom';
import { formatSales } from '../utils/helpers';
const ProductCard = ({ product }) => {
    return (
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
            <div style={{ backgroundColor: '#fff', borderRadius: '6px', overflow: 'hidden', border: '1px solid #e0e0e0', transition: '0.3s', cursor: 'pointer', height: '100%' }}>
                <img src={product.pic} alt="" style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
                <div style={{ padding: '12px' }}>
                    <h3 style={{ fontSize: '13px', color: '#333', height: '36px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: '1.4' }}>{product.title}</h3>
                    <p style={{ color: '#ff6a00', fontSize: '18px', fontWeight: '800', margin: '10px 0' }}>$ {product.price}</p>
                    <p style={{ fontSize: '11px', color: '#888' }}>
                        🔥 {formatSales(product.sales)} Sold | 📍 {product.location}
                    </p>
                    <button style={{ width: '100%', marginTop: '10px', padding: '7px', background: '#ff6a00', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>View Details</button>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;