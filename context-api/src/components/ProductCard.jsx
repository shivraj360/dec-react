
import React from "react";
import { MyStore } from '../context/MyContext'
import { useState, useContext } from 'react';

const ProductCard = ({productsData}) => {
    
    let {cartData, setCartData} =  useContext(MyStore);
  return (
    <div className="w-72 bg-gray-900 rounded-2xl overflow-hidden shadow-lg">

      {/* Product Image */}
      <div className="h-64 bg-gray-800 p-6 relative">
        <span className="absolute top-4 right-4 text-2xl text-gray-400">
          ♡
        </span>

        <img
          src={productsData.image}
          alt="Product"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">

        <p className="text-xs uppercase tracking-wider text-blue-600 font-semibold">
          Men's Clothing
        </p>

        <h2 className="text-lg font-semibold text-white mt-2">
         { productsData.title}
        </h2>

        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
          Your perfect pack for everyday use and walks in the forest.
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-yellow-500">★★★★★</span>
          <span className="text-sm text-gray-400">3.9 (120)</span>
        </div>

        {/* Price & Button */}
        <div className="flex justify-between items-center mt-5">
          <h2 className="text-2xl font-bold text-white-900">
            {productsData.price}
          </h2>

          <button onClick={() => {setCartData(prev =>[...prev,productsData])}} className="bg-black text-white px-4 py-2 rounded-lg text-sm">
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
