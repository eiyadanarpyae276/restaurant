import React,{useState} from 'react';
import Sidebar from '../components/shared/Sidebar';
import Header from '../components/shared/Header';
import TableCard from '../components/tables/TableCard';
import {tables} from "../constants";
import BottomNav from '../components/shared/BottomNav';


function Tables() {

  const [status,setStatus] = useState("all");

  return (
    <div className="flex h-screen bg-slate-200">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        <div className="sticky top-0 z-10 bg-white">
          <Header />
        </div>

        <section className="bg-slate-200 h-screen overflow-hidden">

          <div className="flex items-center justify-between px-10 py-4 mt-2">
            <div className="flex items-center gap-4">
              <h1 className="text-gray-600 text-2xl font-bold tracking-wider">Tables</h1>
            </div>

            <div className="flex items-center justify-around gap-4">
              <button onClick={() => setStatus("all")} className={`text-gray-500 text-lg ${status === "all" && "bg-slate-300"} rounded-lg px-5 py-2 font-semibold`}>All</button>
              <button onClick={() => setStatus("progress")} className={`text-gray-500 text-lg ${status === "progress" && "bg-slate-300"} rounded-lg px-5 py-2 font-semibold`}>Booked</button>
            </div>
          </div>

          <div className="flex flex-wrap gap-5 px-10 py-5 overflow-y-scroll h-[700px] scrollbar-hide">
            {
              tables.map((table) => {
                return (
                  <TableCard key={table.id} id={table.id} name={table.name} status={table.status} initials={table.initial} seats={table.seats}/>
                )
              })
            }
          </div>
      
    
        </section>

      </div>

      <BottomNav/>

    </div>

  )
}

export default Tables