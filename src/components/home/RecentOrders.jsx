import React from 'react';
import OrderList from "./OrderLists";

// import react icons 
import { FaSearch } from 'react-icons/fa';

function RecentOrders() {
  return (
    <div className="px-8 mt-6">
      <div className="bg-[#1a1a1a] w-full h-[450px] rounded-lg">

        <div className="flex justify-between items-center px-6 py-4">
          <h1 className="text-[#f5f5f5] text-lg font-semibold tracking-wide">Recent Orders</h1>
          <a href="" className="text-blue-500 text-sm font-semibold">View all</a>
        </div>

        <div className="flex items-center gap-4 bg-[#1f1f1f] rounded-[15px] px-5 py-4 mx-6">
          <FaSearch className="text-[#f5f5f5]"/>
          <input
            type="text"
            placeholder="Search recent orders..."
            className="bg-[#1f1f1f] outline-none text-[#f5f5f5]"
          />
        </div>

        {/* Order lists  */}
        <div className="mt-4 px-6 overflow-scroll h-[300px] scrollbar-hide">
          <OrderList/>
          <OrderList/>
          <OrderList/>
          <OrderList/>
          <OrderList/>
          <OrderList/>
        </div>


      </div>
    </div>
  )
}

export default RecentOrders