import React from 'react';

const SpecTable = ({ attributes }) => {
    if (!attributes || attributes.length === 0) {
        return <div className="p-10 text-center text-gray-400 font-bold uppercase tracking-widest text-xs">No specifications found.</div>;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200 border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            {attributes.map((attr, i) => (
                <div key={i} className="flex bg-white p-4 hover:bg-gray-50 transition-colors">
                    <div className="w-1/3 font-bold text-gray-500 text-[10px] md:text-xs uppercase tracking-wider flex items-center">
                        {attr.PropertyName}
                    </div>
                    <div className="w-2/3 text-gray-800 text-sm font-semibold pl-4 border-l border-gray-50">
                        {attr.Value}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SpecTable;