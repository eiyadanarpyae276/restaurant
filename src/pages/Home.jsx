import React from "react";
import BgImage from "../assets/images/home.jpg";
import { Link } from "react-router-dom";
import { homemenus } from "../constants/index";

// icons
import { LogOut } from "lucide-react";

function Home() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-sm"
        style={{ backgroundImage: `url(${BgImage})` }}
      ></div>

      {/* Semi-transparent */}
      <div className="absolute inset-0 bg-white bg-opacity-40"></div>

      {/* Card */}
      <div className="relative z-10 flex flex-col items-center w-full">
        <h1 className="text-3xl font-bold mb-6">Welcome!</h1>

        <div className="grid grid-cols-3 gap-3 w-full max-w-4xl px-4">
          {homemenus.map((menu) => (
            <Link key={menu.href} to={menu.href}>
              <div className="flex flex-col items-center px-6 py-6 bg-white rounded-xl shadow-md hover:bg-gray-100 transition">
                <menu.icon className={`w-10 h-10 mb-2 ${menu.color}`} />
                <span className="font-medium text-center">{menu.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-4 flex items-center space-x-2 z-10">
        <div className="bg-white p-2 rounded-full shadow hover:bg-gray-100 cursor-pointer transition">
          <LogOut className="w-5 h-5" />
        </div>
        <span className="text-lg text-white bg-black bg-opacity-50 px-2 py-1 rounded">
          Log out
        </span>
      </div>
    </div>
  );
}

export default Home
