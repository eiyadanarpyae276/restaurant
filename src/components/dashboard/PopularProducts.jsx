import React from 'react';
import {popularProducts} from "../../constants/index";

function PopularProducts() {
  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center px-4 sm:px-6 py-4">
        <h1 className="text-gray-700 text-lg font-semibold tracking-wide">Popular Products</h1>
        <a href="#" className="text-blue-500 text-sm font-semibold">View all</a>
      </div>

      <div className="overflow-y-auto h-[387px] scrollbar-hide px-4 sm:px-6">
        {popularProducts.map((product) => (
          <div 
            key={product.id} 
            className="flex items-center gap-3 sm:gap-4 bg-gray-200 rounded-[15px] px-4 sm:px-6 py-4 mt-4"
          >
            <h1 className="text-gray-500 font-bold text-xl mr-2 sm:mr-4">
              {product.id < 10 ? `0${product.id}` : product.id}
            </h1>

            <img 
              src={product.image} 
              alt={product.name} 
              className="w-[40px] sm:w-[50px] h-[40px] sm:h-[50px] rounded-full"
            />

            <div>
              <h1 className="text-gray-600 font-semibold tracking-wide">{product.name}</h1>
              <p className="text-gray-400 text-sm font-semibold mt-1">
                <span className="text-gray-500">Orders: </span>
                {product.numberOfOrders}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PopularProducts