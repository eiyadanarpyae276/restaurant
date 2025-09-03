import React, { useState , useRef} from 'react';
import Header from "../components/shared/Header";
import Sidebar from "../components/shared/Sidebar";
import Profile from "../assets/images/profile.jpeg";

// icons
import { FaCameraRetro } from "react-icons/fa";
import { Eye, EyeOff, MonitorSmartphone } from "lucide-react";


const tabs = [
  { id: "account", label: "Account" },
  { id: "session", label: "Session"},
  { id: "security", label: "Security" }
];

const POSCard = ({ title, date, balance, color, iconBg, onClick, active }) => {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl shadow-md w-80 h-40 p-4 flex flex-col gap-2 cursor-pointer border-2 ${
        active ? "border-gray-500" : "border-transparent"
      }`}
      style={{ backgroundColor: color }}
    >
      <div className="p-0 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-md flex items-center justify-center"
              style={{ backgroundColor: iconBg }}
            >
              <MonitorSmartphone />
            </div>
            <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
          </div>
        
        </div>

        <div className="text-sm text-gray-600 mt-8">
          <p>
            <span className="font-medium">Closed:</span> {date}
          </p>
          <p>
            <span className="font-medium">Balance:</span> {balance}
          </p>
        </div>

      </div>
    </div>
  );
};


const SessionCard = ({ session }) => {
  return (
    <div className="rounded-xl shadow p-6 w-full bg-white">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold">Session</h3>
        <span className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-full">
          Active
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm text-gray-800 mb-4">
        <div>
          <p>
            <span className="font-semibold">Cashier:</span> {session.cashier}
          </p>
          <p>
            <span className="font-semibold">Start Time:</span> {session.startTime}
          </p>
          <p>
            <span className="font-semibold">Total Sales:</span> ${session.totalSales}
          </p>
          <p>
            <span className="font-semibold">Transactions:</span> {session.transactions}
          </p>
        </div>
        <div>
          <p>
            <span className="font-semibold">ID:</span> {session.id}
          </p>
          <p>
            <span className="font-semibold">End Time:</span> {session.endTime}
          </p>
          <p>
            <span className="font-semibold">Refunds:</span> ${session.refunds}
          </p>
        </div>
      </div>
      <div className="mb-4">
        <h4 className="font-semibold">Activity Log</h4>
        <div className="mt-2 p-4 bg-gray-100 rounded-lg text-sm h-[250px] overflow-y-scroll scrollbar-hide">
          {session.activity.map((log, index) => (
            <p key={index}>- {log}</p>
          ))}
        </div>
      </div>
      <div className="flex gap-4">
        <button className="bg-yellow-400 text-white px-4 py-2 rounded hover:bg-yellow-500">
          Pause Session
        </button>
        <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
          End Session
        </button>
      </div>
    </div>
  );
};





function Setting() {
  
  const [activeTab, setActiveTab] = useState("account");
  const [enabled, setEnabled] = useState(false);

  const [showModal, setShowModal] = useState(false);

  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [activePOS, setActivePOS] = useState(1);


  const sessions = {
    1: {
      cashier: "Jane Doe",
      id: "user123",
      startTime: "09:00 AM",
      endTime: "05:00 AM",
      totalSales: "1430.00",
      refunds: "50.00",
      transactions: 45,
      activity: [
        "09:02 AM: Sale $30.00 (Cash)",
        "09:15 AM: Applied 10% Discount",
        "09:35 AM: Refund $20.00 (Card)",
        "09:35 AM: Refund $20.00 (Card)",
        "09:35 AM: Refund $20.00 (Card)",
        "09:35 AM: Refund $20.00 (Card)",
        "09:35 AM: Refund $20.00 (Card)",
      ],
    },
    2: {
      cashier: "John Smith",
      id: "user456",
      startTime: "10:00 AM",
      endTime: "06:00 PM",
      totalSales: "980.00",
      refunds: "30.00",
      transactions: 38,
      activity: [
        "10:10 AM: Sale $40.00 (Cash)",
        "10:15 AM: Applied 5% Discount",
        "10:45 AM: Refund $10.00 (Card)",
      ],
    },
  };

  
  const renderContent = () => {
    switch (activeTab) {
      case "account":
        return (
          <div className="flex-1 bg-slate-200 p-2">
            <div className="grid grid-cols-12 gap-8">
      
            {/* For Account */}
              <div className="col-span-9">
                <h1 className="text-3xl font-bold mb-8">Account</h1>

                {/* Profile Section */}
                <div className="mb-10">
                  <h2 className="text-xl font-semibold mb-1">Profile</h2>
                  <div className="flex justify-between items-center mb-5 mr-[60%]">
                    <p>Profile picture</p>

                    <div className="flex items-center space-x-6">
                      <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-gray-300">
                        <img
                          src={Profile}
                          alt="Profile"
                          className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black text-white bg-opacity-20 hover:bg-opacity-50 transition-opacity cursor-pointer">
                          <FaCameraRetro />
                        </div>
                      </div>

                      <div>
                        <button className="block text-sm text-blue-600 hover:underline">Upload new picture</button>
                        <button className="block text-sm text-red-500 hover:underline mt-1">Remove</button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="First name"
                      className="p-2 border rounded w-full focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Last name"
                      className="p-2 border rounded w-full focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="email"
                      placeholder="Email"
                      className="p-2 border rounded w-full mt-4 focus:outline-none"
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      className="p-2 border rounded w-full mt-4 focus:outline-none"
                    />
                  </div>

                  
                  <textarea
                    placeholder="About"
                    className="p-2 border rounded w-full mt-4 h-24 focus:outline-none"
                  ></textarea>

                  <p className="text-sm text-gray-500 mt-1">
                    Brief description for profile.
                  </p>

                </div>

                

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button className="px-4 py-2 border rounded bg-white hover:bg-gray-100">
                    Cancel
                  </button>
                  <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                    Save
                  </button>
                </div>

              </div>
            </div>
          </div>
        );
      case "session":
        return (
          <div className="flex flex-col gap-6 p-6">

            <div className="flex gap-4">
              <POSCard
                title="POS Machine No-1"
                date="04/12/2024"
                balance="$2,243.57"
                color="#FDF6EC"
                iconBg="#FBBF77"
                onClick={() => setActivePOS(1)}
                active={activePOS === 1}
              />
              <POSCard
                title="POS Machine No-2"
                date="04/12/2024"
                balance="$2,243.57"
                color="#EEEAFE"
                iconBg="#BCA5FF"
                onClick={() => setActivePOS(2)}
                active={activePOS === 2}
              />
              <div className="w-80 h-40 bg-white border border-dashed border-gray-500 flex justify-center items-center rounded-2xl">
                + Add New Machine
              </div>
            </div>

            <div className="w-full max-w-4xl">
              <SessionCard session={sessions[activePOS]} />
            </div>
          </div>
            
        );
      case "security":
        return (
          <div className="flex-1 p-2">
            <h1 className="text-2xl font-semibold mb-8">Account Security</h1>

            {/* Account Info */}
            <div className="bg-white p-6 rounded-xl shadow-sm mb-6">

              <h2 className="text-md font-semibold mb-4">Account Informations</h2>
              <div className="mb-4">
                <p className="text-sm font-medium">Email address</p>
                <p className="text-sm text-gray-600">
                  a***n@gmail.com — If you need to change your e-mail address, please contact{' '}
                  <a href="#" className="text-blue-600 hover:underline">Customer Service</a>
                </p>
              </div>
          
            </div>

            {/* Security Settings */}
            <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
              <h2 className="text-md font-semibold mb-4">Security Settings</h2>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-sm font-medium">Google Authenticator (2FA)</p>
                  <p className="text-sm text-gray-600">Use the Authenticator to get verification codes for better security.</p>
                </div>
                <label className="inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked readOnly className="sr-only peer" />
                  <div
                    onClick={() => setEnabled(!enabled)}
                    className={`w-14 h-8 flex items-center bg-green-600 rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                      enabled ? "bg-green-600" : "bg-gray-300"
                    }`}
                  >
                    <div
                      className={`bg-white w-6 h-6 rounded-full shadow-md transform duration-300 ease-in-out ${
                        enabled ? "translate-x-6" : "translate-x-0"
                      }`}
                    />
                  </div>
                </label>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">Password</p>
                  <p className="text-sm text-gray-600">Set a unique password for better protection</p>
                </div>
                <button onClick={()=> setShowModal(true)} className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 text-sm font-medium">Set password</button>
              </div>
            </div>


            {showModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                <div className="bg-white rounded-2xl p-6 w-[600px] shadow-xl relative">
                  {/* Close Button */}
                  <button
                    className="absolute top-4 right-4 text-gray-500 hover:text-red-600"
                    onClick={() => setShowModal(false)}
                  >
                    ✕
                  </button>

                  <div className="flex items-center justify-center bg-gradient-to-br from-white to-blue-50">
                    <div className="bg-white shadow-lg rounded-xl w-[300px] p-6 space-y-4">
                      <h2 className="text-xl font-semibold">Set New Password</h2>

                      {/* Password Input */}
                      <div>
                        <label className="text-sm font-medium">New Password</label>
                        <div className="relative mt-1">
                          <input
                            type={showPassword ? "text" : "password"}
                            className="w-full border rounded px-3 py-2 text-sm focus:outline-none"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter new password"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-2.5 text-gray-500"
                          >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>

                        <p className="text-xs mt-1 text-gray-400">
                          At least 8 characters and 2 numbers
                        </p>

                      </div>

                      {/* Repeat Password */}
                      <div>
                        <label className="text-sm font-medium">Repeat New Password</label>
                        <input
                          type="password"
                          className="w-full border rounded px-3 py-2 text-sm mt-1 focus:outline-none"
                          value={repeatPassword}
                          onChange={(e) => setRepeatPassword(e.target.value)}
                          placeholder="Repeat password"
                        />
                      </div>

                      {/* Confirm Button */}
                      <button className="w-full bg-green-500 text-white rounded py-2 text-sm font-medium hover:bg-green-600 transition">
                        Confirm
                      </button>

                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>
        );
      
    }
  };

  return (
    <div className="flex h-screen bg-slate-200">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        <div className="sticky top-0 z-10 bg-white">
          <Header />
        </div>

        <div className="flex h-screen">

          {/* Sidebar from setting */}
          <aside className="w-64 bg-white shadow-md p-4">
            <h2 className="text-2xl font-bold mb-6">Settings</h2>
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                    activeTab === tab.id
                    ? "bg-gray-500 text-white"
                    : "text-gray-700 hover:bg-gray-200"
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-6 overflow-y-scroll scrollbar-hide">{renderContent()}</main>

        </div>

      </div>

    </div>
    
  );
}

export default Setting

