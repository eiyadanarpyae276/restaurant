import React, { useState } from 'react';
import { orders as initialOrders } from '../../constants';


function OrderCard() {
  const [orderList, setOrderList] = useState(initialOrders);

  const handleConfirm = (id) => {
    const updatedOrders = orderList.map((o) =>
      o.id === id && o.status === "Pending" ? { ...o, status: "Completed" } : o
    );
    setOrderList(updatedOrders);
  };

  const subtotal = orderList.reduce((sum, order) => sum + order.amount, 0);
  const tax = 5;
  const discount = 3;
  const total = subtotal + tax - discount;

  return (
    <div className="bg-[#f5f5f5] p-4 rounded-lg mb-4">
      <div className="flex items-center gap-5">
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col items-start gap-2">
            <h1 className="text-gray-600 text-lg font-semibold tracking-wide">Table No.2</h1>
            <p className="text-gray-500 text-sm">#101/ Dine in</p>
            <p className="text-gray-500 text-sm">Sale person : Su Su</p>
            <p className="text-gray-500 text-sm">21/5/2025 10:30:41</p>
          </div>
          <div className="flex items-end gap-2">
            <button
              className={`text-gray-800 px-4 py-2 rounded-lg ${
                orderList.some(order => order.status === "Pending") ? "bg-yellow-300" : "bg-green-400"
              }`}
            >
              {orderList.some(order => order.status === "Pending") ? "Pending" : "Completed"}
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-4 text-[#ababab]">
        <div className="w-full h-[300px] overflow-y-scroll scrollbar-hide">
          <table className="w-full bg-white text-left text-sm text-gray-600">
            <thead className="bg-slate-500 sticky top-0 z-0">
              <tr className="text-gray-100">
                <th className="px-6 py-4">No.</th>
                <th className="px-6 py-4">Item Name</th>
                <th className="px-6 py-4">Qty</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {orderList.map((order, index) => (
                <tr key={order.id} className="border-b border-gray-500">
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{order.item}</td>
                  <td className="px-4 py-2">{order.quantity}</td>
                  <td className="px-4 py-2">${order.amount}</td>
                  <td className="px-4 py-2">
                    <button
                      className={`text-gray-800 px-4 py-2 rounded-lg ${
                        order.status === "Completed" ? "bg-green-400" : "bg-yellow-300"
                      }`}
                    >
                      {order.status}
                    </button>
                  </td>
                  <td className="px-4 py-2 gap-3">
                    <button
                      onClick={() => handleConfirm(order.id)}
                      disabled={order.status === "Completed"}
                      className={`bg-orange-300 text-gray-800 px-4 py-2 rounded-lg ${
                        order.status === "Completed"
                          ? "cursor-not-allowed opacity-50"
                          : "hover:bg-orange-400"
                      }`}
                    >
                      Confirm
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-end text-gray-500 mt-4">
        <div className="w-64 space-y-4">
          <div className="flex justify-between mr-6">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mr-6">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mr-6">
            <span>Discount</span>
            <span>${discount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mr-6 font-semibold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderCard;
