import React from 'react';
import Sidebar from '../components/shared/Sidebar';
import Header from '../components/shared/Header';
import MenuContainer from '../components/menu/MenuContainer';
import CustomerInfo from '../components/menu/CustomerInfo';
import CartInfo from '../components/menu/CartInfo';
import BillInfo from '../components/menu/BillInfo';
import BottomNav from '../components/shared/BottomNav';

// import react icons 
import { MdRestaurantMenu } from 'react-icons/md';
import { useSelector } from 'react-redux';



function Menu() {

  const customerData = useSelector(state => state.customer);

  return (

    <div className="flex h-screen bg-slate-200">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        <div className="sticky top-0 z-10 bg-white">
          <Header />
        </div>

        <section className="bg-slate-100 h-screen overflow-hidden flex gap-3">

          {/* Left Div  */}
          <div className="w-[60%]">
            <div className="flex items-center justify-between px-10 py-4 mt-2">
              <h1 className="text-gray-700 text-2xl font-bold tracking-wider">Menu</h1>
          
              <div className="flex items-center justify-around gap-4">
                <div className="flex items-center gap-3 cursor-pointer">
                  <MdRestaurantMenu className="text-gray-600 text-3xl"/>
                  <div className="flex flex-col items-start">
                    <h1 className="text-md text-gray-600 font-semibold">{customerData.customerName || "Customer Name"}</h1>
                    <p className="text-xs text-gray-500 font-medium">{customerData.tableNo || "N/A"}</p>
                  </div>
                </div>
              </div>

          </div>

          <MenuContainer/>
        </div>

        {/* Right Div  */}
        <div className="flex-[1] bg-white mt-4 mr-3 h-[800px] rounded-lg pt-2">
          {/* Customer Info */}
          <CustomerInfo/>

          <hr className="border-[#2a2a2a] border-t-2"/>

          {/* Cart Item  */}
          <CartInfo/>

          <hr className="border-[#2a2a2a] border-t-2"/>

          {/* Bills  */}
          <BillInfo/>
        </div>

      </section>
    </div>

    <BottomNav/>

  </div>

    
  )
}

export default Menu