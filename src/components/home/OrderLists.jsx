import React from 'react';

// import react icons 
import { FaCheckDouble } from "react-icons/fa";
import { FaCircle } from "react-icons/fa";

function OrderLists() {
  return (
    <div className="flex items-center gap-5 mb-3">
      <button className="bg-lime-300 p-3 uppercase text-xl font-bold rounded-lg">am</button>

      <div className="flex items-center justify-between w-[100%]">

        <div className="flex flex-col items-start gap-2">
          <h1 className="text-[#f5f5f5] text-lg font-semibold tracking-wide">Polly</h1>
          <p className="text-[#ababab] text-sm">8 Items</p>
        </div>

        <div>
          <h1 className="text-lime-300 font-semibold border border-lime-300 rounded-lg p-1">Table No: 3</h1>
        </div>

        <div className="flex flex-col items-end gap-2">
          <p className="text-green-600"><FaCheckDouble className="inline mr-2"/>Ready</p>
          <p className="text-[#ababab] text-sm"><FaCircle className="inline mr-2 text-green-600"/> Ready to serve</p>
        </div>

      </div>
    </div>
  )
}

export default OrderLists