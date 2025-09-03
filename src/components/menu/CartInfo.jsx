import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { RiDeleteBin2Fill } from "react-icons/ri";
import { removeItem } from '../../redux/slices/cartSlice';

function CartInfo() {
  const cartData = useSelector(state => state.cart);
  const scrollRef = useRef();
  const dispatch = useDispatch();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [cartData]);

  const handleRemove = (itemId) => {
    dispatch(removeItem(itemId));
  };

  return (
    <div className="px-4">
      <h1 className="text-lg text-gray-500 font-semibold tracking-wide">
        Order Details
      </h1>

      <div className="rounded-lg overflow-hidden m-5">
        
        <table className="w-full bg-gray-300 text-center text-sm text-gray-500">
          <thead className="bg-gray-200 block">
            <tr className="table w-full table-fixed">
              <th className="p-4 font-medium text-gray-900 w-[25%]">Description</th>
              <th className="p-4 font-medium text-gray-900 w-[10%]">Qty</th>
              <th className="p-4 font-medium text-gray-900 w-[10%]">Price</th>
              <th className="p-4 font-medium text-gray-900 w-[10%]">Amount</th>
              <th className="p-4 font-medium text-gray-900 w-[10%]">Discount</th>
              <th className="p-4 font-medium text-gray-900 w-[10%]">Action</th>
            </tr>
          </thead>

          <tbody
            ref={scrollRef}
            className="block overflow-y-scroll h-[250px] scrollbar-hide"
          >
            {cartData.length === 0 ? (
              <tr className="table w-full table-fixed">
                <td colSpan="6" className="text-[#ababab] text-sm text-center py-4">
                  Your Cart is empty!
                </td>
              </tr>
            ) : (
              cartData.map((item) => (
                <tr key={item.id} className="table w-full table-fixed border-b">
                  <td className="px-6 py-4 w-[25%]">
                    <div className="flex items-center">
                      <img
                        src={item.image}
                        className="w-10 h-10 rounded-full object-cover object-center"
                        alt={item.name}
                      />
                      <div className="ml-3">
                        <p className="text-gray-700 font-medium">{item.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 w-[10%]">{item.quantity}</td>
                  <td className="px-6 py-4 w-[10%]">{item.pricePerQuantity}</td>
                  <td className="px-6 py-4 w-[10%]">{item.price}</td>
                  <td className="px-6 py-4 w-[10%]">—</td>
                  <td className="px-6 py-4 w-[10%]">
                    <div className="flex items-center gap-3">
                      <RiDeleteBin2Fill
                        onClick={() => handleRemove(item.id)}
                        className="text-red-500 cursor-pointer"
                        size={20}
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default CartInfo;
