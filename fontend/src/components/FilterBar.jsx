import React from 'react';

const FilterBar = ({
    setSort, currentSort,
    tempMin, setTempMin,
    tempMax, setTempMax,
    tempMinVol, setTempMinVol,
    handleApply, handleReset
}) => {
    return (
        <div className="flex flex-wrap items-center gap-5 bg-white p-4 md:px-6 md:py-4 rounded-xl mb-8 shadow-sm border border-gray-100">

            {/* Sorting */}
            <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-600">Sort By:</span>
                <select
                    value={currentSort}
                    onChange={(e) => setSort(e.target.value)}
                    className="p-2.5 rounded-lg border border-gray-200 outline-none bg-gray-50 cursor-pointer text-sm font-medium focus:border-primary transition-all"
                >
                    <option value="Popularity:Desc">Best Match</option>
                    <option value="Sales:Desc">Best Selling</option>
                    <option value="Price:Asc">Price (Low to High)</option>
                    <option value="Price:Desc">Price (High to Low)</option>
                </select>
            </div>

            {/* Price Range */}
            <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-600">Price ($):</span>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        placeholder="Min"
                        value={tempMin}
                        onChange={e => setTempMin(e.target.value)}
                        className="w-20 p-2.5 rounded-lg border border-gray-200 outline-none text-sm focus:border-primary transition-all"
                    />
                    <span className="text-gray-300">-</span>
                    <input
                        type="number"
                        placeholder="Max"
                        value={tempMax}
                        onChange={e => setTempMax(e.target.value)}
                        className="w-20 p-2.5 rounded-lg border border-gray-200 outline-none text-sm focus:border-primary transition-all"
                    />
                </div>
            </div>

            {/* Min Sales */}
            <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-600">Min Sales:</span>
                <select
                    value={tempMinVol}
                    onChange={e => setTempMinVol(e.target.value)}
                    className="p-2.5 rounded-lg border border-gray-200 outline-none bg-gray-50 cursor-pointer text-sm font-medium focus:border-primary transition-all"
                >
                    <option value="0">All</option>
                    <option value="10">10+</option>
                    <option value="100">100+</option>
                    <option value="1000">1000+</option>
                </select>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3 ml-auto w-full md:w-auto justify-end border-t md:border-none pt-4 md:pt-0">
                <button
                    onClick={handleApply}
                    className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold hover:bg-orange-600 transition-all text-sm uppercase tracking-wide shadow-md shadow-orange-200 active:scale-95"
                >
                    APPLY
                </button>
                <button
                    onClick={handleReset}
                    className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-lg font-bold hover:bg-gray-200 transition-all text-sm uppercase tracking-wide active:scale-95"
                >
                    RESET
                </button>
            </div>
        </div>
    );
};

export default FilterBar;