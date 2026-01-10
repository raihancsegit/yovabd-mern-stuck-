import React, { useEffect, useState } from 'react';
import api from '../../api/config';
import { Link } from 'react-router-dom';

const Suggestions = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        api.get('/search?q=trending').then(res => setItems(res.data.slice(0, 6)));
    }, []);

    return (
        <div className="mt-8">
            <h4 className="font-black text-gray-800 text-sm mb-6 pb-2 border-b-2 border-primary w-fit uppercase tracking-widest">
                Recommended For You
            </h4>

            <div className="space-y-5">
                {items.map(item => (
                    <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        className="flex gap-4 group no-underline items-center"
                    >
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm flex-shrink-0">
                            <img
                                src={item.pic}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                alt={item.title}
                                referrerPolicy="no-referrer"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <h5 className="text-[11px] font-bold text-gray-700 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                                {item.title}
                            </h5>
                            <div className="text-primary font-black text-sm tracking-tighter">
                                $ {parseFloat(item.price).toFixed(2)}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Suggestions;