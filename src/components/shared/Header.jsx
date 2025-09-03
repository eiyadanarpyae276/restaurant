import React from 'react';
import {FaUserCircle} from "react-icons/fa";
import {FaBell} from "react-icons/fa";


function Header() {
  return (
    <header className="flex justify-between items-center py-4 px-8 bg-gray-400">
      {/* for logo */}
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-semibold text-gray-800">Lotus</h1>
      </div>

      
      {/* user details */}
      <div className="flex items-center gap-4">
        <div className="p-3 cursor-pointer">
          <FaBell className="text-gray-800 text-2xl"/>
        </div>
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="relative">
            <FaUserCircle className="text-gray-800 text-3xl"/>
            <span className="w-2 h-2 bg-green-500 rounded-full absolute right-0 bottom-0 ring ring-white"></span>
          </div>
          <div className="hidden sm:flex flex-col items-start">
            <h1 className="text-lg text-gray-800 font-semibold">Polly</h1>
            <p className="text-xs text-gray-600 font-medium">Admin</p>
          </div>
        </div>
      </div>

    </header>
  )
}

export default Header