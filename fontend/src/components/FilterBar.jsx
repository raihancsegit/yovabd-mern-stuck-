import React from 'react';

const FilterBar = ({ setSort, setMinPrice, setMaxPrice, handleFilterSubmit }) => {
    return (
        <div style={{ display: 'flex', gap: '20px', backgroundColor: '#fff', padding: '15px 25px', borderRadius: '8px', marginBottom: '25px', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>

            {/* Sorting */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '14px', color: '#666' }}>Sort By:</span>
                <select onChange={(e) => setSort(e.target.value)} style={selectStyle}>
                    <option value="Popularity:Desc">Best Match</option>
                    <option value="Price:Asc">Price (Low to High)</option>
                    <option value="Price:Desc">Price (High to Low)</option>
                    <option value="Sales:Desc">Best Selling</option>
                </select>
            </div>

            {/* Price Range */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '14px', color: '#666' }}>Price ($):</span>
                <input type="number" placeholder="Min" onChange={(e) => setMinPrice(e.target.value)} style={inputStyle} />
                <span>-</span>
                <input type="number" placeholder="Max" onChange={(e) => setMaxPrice(e.target.value)} style={inputStyle} />
            </div>

            <button onClick={handleFilterSubmit} style={btnStyle}>Apply Filters</button>
        </div>
    );
};

const selectStyle = { padding: '8px', borderRadius: '4px', border: '1px solid #ddd', outline: 'none' };
const inputStyle = { padding: '8px', borderRadius: '4px', border: '1px solid #ddd', width: '80px', outline: 'none' };
const btnStyle = { padding: '8px 20px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' };

export default FilterBar;