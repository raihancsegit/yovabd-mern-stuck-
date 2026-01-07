import React from 'react';

const FilterBar = ({
    setSort, currentSort,
    tempMin, setTempMin,
    tempMax, setTempMax,
    tempMinVol, setTempMinVol,
    handleApply, handleReset
}) => {
    return (
        <div style={filterBarStyle}>
            {/* Sorting */}
            <div style={filterItem}>
                <span style={labelStyle}>Sort By:</span>
                <select value={currentSort} onChange={(e) => setSort(e.target.value)} style={selectStyle}>
                    <option value="Popularity:Desc">Best Match</option>
                    <option value="Sales:Desc">Best Selling</option>
                    <option value="Price:Asc">Price (Low to High)</option>
                    <option value="Price:Desc">Price (High to Low)</option>
                </select>
            </div>

            {/* Price Range */}
            <div style={filterItem}>
                <span style={labelStyle}>Price ($):</span>
                <input type="number" placeholder="Min" value={tempMin} onChange={e => setTempMin(e.target.value)} style={inputStyle} />
                <span style={{ color: '#ccc' }}>-</span>
                <input type="number" placeholder="Max" value={tempMax} onChange={e => setTempMax(e.target.value)} style={inputStyle} />
            </div>

            {/* Min Sales */}
            <div style={filterItem}>
                <span style={labelStyle}>Min Sales:</span>
                <select value={tempMinVol} onChange={e => setTempMinVol(e.target.value)} style={selectStyle}>
                    <option value="0">All</option>
                    <option value="10">10+</option>
                    <option value="100">100+</option>
                    <option value="1000">1000+</option>
                </select>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '10px', marginLeft: 'auto' }}>
                <button onClick={handleApply} style={applyBtnStyle}>APPLY</button>
                <button onClick={handleReset} style={{ ...applyBtnStyle, background: '#eee', color: '#333' }}>RESET</button>
            </div>
        </div>
    );
};

const filterBarStyle = { display: 'flex', gap: '20px', backgroundColor: '#fff', padding: '15px 25px', borderRadius: '8px', marginBottom: '30px', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', border: '1px solid #eee', flexWrap: 'wrap' };
const filterItem = { display: 'flex', alignItems: 'center', gap: '10px' };
const labelStyle = { fontSize: '14px', fontWeight: '600', color: '#555' };
const selectStyle = { padding: '10px', borderRadius: '5px', border: '1px solid #ddd', outline: 'none', background: '#f9f9f9', cursor: 'pointer' };
const inputStyle = { padding: '10px', borderRadius: '5px', border: '1px solid #ddd', width: '80px', outline: 'none' };
const applyBtnStyle = { padding: '10px 20px', backgroundColor: '#ff6a00', color: '#fff', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s' };

export default FilterBar;