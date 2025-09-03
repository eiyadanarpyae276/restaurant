import React, {useState} from 'react';
import Sidebar from '../components/shared/Sidebar';
import Header from '../components/shared/Header';
import OrderCard from "../components/orders/OrderCard";
import BottomNav from '../components/shared/BottomNav';


function Orders() {

  const [status,setStatus] = useState('all');

  return (
    <div className="flex h-screen bg-slate-200">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        <div className="sticky top-0 z-10 bg-white">
          <Header />
        </div>

        <section className="bg-white h-[calc(100vh-5rem)] overflow-hidden">

          <div className="flex items-center justify-between px-10 py-4 mt-2">
            <div className="flex items-center gap-4">
              <h1 className="text-gray-600 text-2xl font-bold tracking-wider">Orders</h1>
            </div>

            <div className="flex items-center justify-around gap-4">
              <button onClick={() => setStatus("all")} className={`text-gray-500 text-lg ${status === "all" && "bg-slate-300"} rounded-lg px-5 py-2 font-semibold`}>All</button>
              <button onClick={() => setStatus("pending")} className={`text-gray-500 text-lg ${status === "pending" && "bg-slate-300"} rounded-lg px-5 py-2 font-semibold`}>Pending</button>
              <button onClick={() => setStatus("completed")} className={`text-gray-500 text-lg ${status === "completed" && "bg-slate-300"} rounded-lg px-5 py-2 font-semibold`}>Completed</button>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 px-14 py-4 overflow-y-scroll scrollbar-hide h-[calc(100vh-5rem-5rem)]">
            <OrderCard/>
            <OrderCard/>
            <OrderCard/>
            <OrderCard/>
            <OrderCard/>
            <OrderCard/>
            <OrderCard/>
            <OrderCard/>
            <OrderCard/>
          </div>

      
        </section>

      </div>

      <BottomNav/>

    </div>

    
  )
}

export default Orders