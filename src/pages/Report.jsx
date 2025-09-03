import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';


const dailyData = [
  { date: "Apr 1", sales: 500 },
  { date: "Apr 2", sales: 700 },
  { date: "Apr 3", sales: 650 },
  { date: "Apr 4", sales: 800 },
  { date: "Apr 5", sales: 950 },
  { date: "Apr 6", sales: 950 },
  { date: "Apr 7", sales: 950 },
  { date: "Apr 8", sales: 950 },
  { date: "Apr 9", sales: 950 },
  { date: "Apr 10", sales: 950 },
  { date: "Apr 11", sales: 950 },
  { date: "Apr 12", sales: 950 },
  { date: "Apr 13", sales: 950 },
  { date: "Apr 14", sales: 950 },
  { date: "Apr 15", sales: 950 },
  { date: "Apr 16", sales: 950 },
  { date: "Apr 17", sales: 950 },
  { date: "Apr 18", sales: 950 },
  { date: "Apr 19", sales: 950 },
  { date: "Apr 20", sales: 950 },
  { date: "Apr 21", sales: 950 },
  { date: "Apr 22", sales: 950 },
  { date: "Apr 23", sales: 950 },
  { date: "Apr 24", sales: 950 },
  { date: "Apr 25", sales: 950 },
  { date: "Apr 26", sales: 950 },
  { date: "Apr 27", sales: 950 },
  { date: "Apr 28", sales: 950 },
  { date: "Apr 29", sales: 950 },
  { date: "Apr 30", sales: 950 },
];

const weeklyData = [
  { date: "Week 1", sales: 3200 },
  { date: "Week 2", sales: 4100 },
  { date: "Week 3", sales: 3800 },
  { date: "Week 4", sales: 4500 },
];

const monthlyData = [
  { date: "Jan", sales: 15204 },
  { date: "Feb", sales: 17450 },
  { date: "Mar", sales: 19800 },
  { date: "Apr", sales: 18250 },
  { date: "May", sales: 18250 },
  { date: "Jun", sales: 18250 },
  { date: "July", sales: 18250 },
  { date: "Aug", sales: 18250 },
  { date: "Sep", sales: 18250 },
  { date: "Oct", sales: 18250 },
  { date: "Nov", sales: 18250 },
  { date: "Dec", sales: 18250 },
];

const products = [
  { name: "T-shirt", quantity: 120, gross: "$2,400.00", net: "$2,400.00" },
  { name: "Jeans", quantity: 90, gross: "$4,500.00", net: "$4,410.00" },
  { name: "Jacket", quantity: 50, gross: "$4,000.00", net: "$3,920.00" },
  { name: "Sneakers", quantity: 80, gross: "$4,304.00", net: "$4,304.00" },
];

const users = [
  { name: "Alice Johnson", transactions: 45, sale: "$1,850.00", hoursWorked: "176 hrs"},
  { name: "Bob Smith", transactions: 38, sale: "$1,420.00", hoursWorked: "176 hrs" },
  { name: "Carol White", transactions: 51, sale: "$2,010.00", hoursWorked: "176 hrs" },
  { name: "David Lee", transactions: 27, sale: "$890.00", hoursWorked: "176 hrs" },
];

export default function Report() {
  const [view, setView] = useState("daily");

  const reportData =
    view === "daily" ? dailyData : view === "weekly" ? weeklyData : monthlyData;


    const report = {
      employee: {
        name: "Sarah Mitchell",
        id: "EMP1023",
        role: "Cashier",
        shift: "Morning (9 AM – 5 PM)"
      },
      summary: {
        totalSales: "$12,480.00",
        transactions: 184,
        avgSale: "$67.83",
        discounts: "$312.00",
        voids: 4,
        itemsSold: 732,
        clockIns: "22 days",
        hoursWorked: "176 hrs",
        breakViolations: 1
      },
      daily: [
        { date: "Apr 1, 2025", sales: "$580.00", transactions: 8, hours: "8 hrs", voids: 0, notes: "" },
        { date: "Apr 2, 2025", sales: "$720.00", transactions: 10, hours: "8 hrs", voids: 1, notes: "Voided return" },
        // Add more days as needed
      ]
    };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Reports</h1>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-5 mb-8">
        <div>
          <div className="w-60 h-30 py-5 px-5 bg-white border border-black rounded-lg">
            <p className="text-sm text-gray-500">Total Sales</p>
            <p className="text-2xl font-bold">$15,204.00</p>
          </div>
        </div>
        <div>
          <div className="w-60 h-30 py-5 px-5 bg-white border border-black rounded-lg">
            <p className="text-sm text-gray-500">Total Transactions</p>
            <p className="text-2xl font-bold">394</p>
          </div>
        </div>
        <div>
          <div className="w-60 h-30 py-5 px-5 bg-white border border-black rounded-lg">
            <p className="text-sm text-gray-500">Average Sale Value</p>
            <p className="text-2xl font-bold">$38.57</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-2 mb-4">
  <button
    onClick={() => setView("daily")}
    className={`px-4 py-2 rounded text-sm font-medium ${view === "daily" ? "bg-blue-600 text-white" : "bg-gray-100"}`}
  >
    Daily
  </button>
  <button
    onClick={() => setView("weekly")}
    className={`px-4 py-2 rounded text-sm font-medium ${view === "weekly" ? "bg-blue-600 text-white" : "bg-gray-100"}`}
  >
    Weekly
  </button>
  <button
    onClick={() => setView("monthly")}
    className={`px-4 py-2 rounded text-sm font-medium ${view === "monthly" ? "bg-blue-600 text-white" : "bg-gray-100"}`}
  >
    Monthly
  </button>
</div>

<div className="bg-white p-4 rounded shadow">
  <div className="text-lg font-semibold mb-4">
    Sales by {view.charAt(0).toUpperCase() + view.slice(1)}
  </div>
  <div className="w-full h-64">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={reportData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="sales" fill="#3B82F6" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
</div>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-4 lg:px-8 mb-8">
      <div className="w-[700px]">
        <div className="flex justify-between ">
          <div className="text-lg font-semibold">Sales by Product</div>
         
          <div className=" flex items-center gap-2">
              <input
                type="text"
                placeholder="Search by item..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
              />
              <button className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-700">Search</button>
            </div>
          </div>

        <div className="mt-4">
          <table className="w-full text-sm">
            <thead className="bg-slate-300">
              <tr className="border-b">
                <th className="py-2">Product</th>
                <th className="py-2">Quantity Sold</th>
                <th className="py-2">Amount</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {products.map((product) => (
                <tr key={product.name} className="border-b last:border-none">
                  <td className="py-2">{product.name}</td>
                  <td className="py-2">{product.quantity}</td>
                  <td className="py-2">{product.net}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
              
      <div className="w-[700px]">
        <div className="flex justify-between ">
          <div className="text-lg font-semibold">Employee Report</div>

          <div className=" flex items-center gap-2">
              <input
                type="text"
                placeholder="Search by name..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
              />
              <button className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-700">Search</button>
            </div>
        </div>
        <div className="mt-4">
          <table className="w-full text-sm">
            <thead className="bg-slate-300">
              <tr className="border-b">
                <th className="py-2">User</th>
                <th>Sales</th>
                <th>Transactions</th>
                <th>Hours Worked</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {users.map((user) => (
                <tr key={user.name} className="border-b last:border-none">
                  <td className="py-2">{user.name}</td>
                  <td>{user.sale}</td>
                  <td>{user.transactions}</td>
                  <td>{user.hoursWorked}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </div>
      

    </div>
  );
}
