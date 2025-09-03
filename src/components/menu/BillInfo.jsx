import React from 'react'
import { useSelector } from 'react-redux'
import { getTotalPrice } from '../../redux/slices/cartSlice'

function BillInfo() {
  
  const total = useSelector(getTotalPrice);
  const taxRate = 5.25;
  const tax = (total * taxRate) / 100;
  const totalPricewithTax = total + tax;

  return (
    <>
      <div className="flex items-center justify-between px-5 mt-1">
        <p className="text-md text-gray-600 font-medium mt-2">Total</p>
        <h1 className="text-gray-500 text-md font-semibold">${total.toFixed(2)}</h1>
      </div>

      <div className="flex items-center justify-between px-5 mt-2">
        <p className="text-md text-gray-600 font-medium mt-2">Tax({taxRate}%)</p>
        <h1 className="text-gray-500 text-md font-semibold">${tax.toFixed(2)}</h1>
      </div>

      <hr className="border-[#afafaf] border-t-2 border-dotted"/>

      <div className="flex items-center justify-between px-5">
        <p className="text-md text-gray-600 font-medium mt-2">Discount</p>
        <h1 className="text-gray-500 text-md font-semibold">0.00</h1>
      </div>

      <div className="flex items-center justify-between px-5">
        <p className="text-md text-gray-600 font-medium mt-2">FOC</p>
        <h1 className="text-gray-500 text-md font-semibold">0.00</h1>
      </div>

      <hr className="border-[#afafaf] border-t-2 border-dotted"/>

      <div className="flex items-center justify-between px-5">
        <p className="text-md text-gray-600 font-bold mt-2">Net Amount</p>
        <h1 className="text-gray-500 text-md font-bold">${totalPricewithTax.toFixed(2)}</h1>
      </div>
      
      <hr className="border-[#afafaf] border-t"/>

      <div className="flex items-center gap-3 px-5 mt-5">
        <button className="bg-[#226769] px-4 py-3 w-full rounded-lg text-[#f5f5f5] font-semibold">Cash</button>
        <button className="bg-[#226769] px-4 py-3 w-full rounded-lg text-[#f5f5f5] font-semibold">Online</button>
      </div>

      <div className="flex items-center gap-3 px-5 mt-2">
        <button className="bg-[#eff20e] px-4 py-3 w-full rounded-lg text-gray-600 text-lg font-semibold">Print Receipt</button>
        <button className="bg-[#2ae83e] px-4 py-3 w-full rounded-lg text-gray-600 text-lg font-semibold">Place Order</button>
      </div>
    </>
  )
}

export default BillInfo