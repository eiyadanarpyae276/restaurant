import React from "react";
import { Search } from "lucide-react";

const orders = [
  {
    id: "ORD123",
    table: "Table 2",
    product: "Product1",
    customer: "John Doe",
    status: "Completed"
  },
  {
    id: "ORD124",
    table: "Table 3",
    product: "Product1",
    customer: "Jane Smith",
    status: "Completed"
  },
  {
    id: "ORD125",
    table: "Table 4",
    product: "Product1",
    customer: "Alan Walker",
    status: "Pending"
  },
  {
    id: "ORD126",
    table: "Table 2",
    product: "Product1",
    customer: "John Doe",
    status: "Completed"
  },
  {
    id: "ORD127",
    table: "Table 5",
    product: "Product10",
    customer: "Justin",
    status: "Pending"
  },
  {
    id: "ORD128",
    table: "Table 5",
    product: "Product10",
    customer: "Justin",
    status: "Pending"
  },
  {
    id: "ORD129",
    table: "Table 5",
    product: "Product10",
    customer: "Justin",
    status: "Completed"
  },
  {
    id: "ORD130",
    table: "Table 5",
    product: "Product10",
    customer: "Justin",
    status: "Completed"
  },
  {
    id: "ORD131",
    table: "Table 5",
    product: "Product10",
    customer: "Justin",
    status: "Completed"
  },
];

const statusStyles = {
  Completed: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Cancelled: "bg-red-100 text-red-700",
};


export default function OrderList() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center ">
        <h1 className="text-gray-700 text-lg font-semibold tracking-wide">Recent Orders</h1>
        <a href="" className="text-blue-500 text-sm font-semibold">View all</a>
      </div>

      <div className="flex items-center justify-between py-2 bg-slate-300 rounded-lg">
        <input placeholder="Search..." className="w-full bg-slate-300 ml-2 focus:outline-none" />
          
        <Search className="mr-3"/>
      </div>

      {/* recent order table */}
      <div className="rounded-lg overflow-hidden mt-5">
        <div className="w-full overflow-x-auto">
          <table className="w-full table-fixed text-left text-sm text-gray-400">
            <thead className="bg-gray-700 sticky top-0 z-10 text-gray-200">
              <tr>
                <th className="pl-2 pr-1 py-4 w-[80px]">Order ID</th>
                <th className="px-6 py-4 w-[100px]">Table</th>
                <th className="px-6 py-4 w-[200px]">Item</th>
                <th className="px-6 py-4 w-[200px]">Customer</th>
                <th className="px-6 py-4 w-[100px]">Status</th>
              </tr>
            </thead>
          </table>
          
          <div className="h-[250px] overflow-y-auto scrollbar-hide">
            <table className="w-full table-fixed text-left text-sm text-gray-400">
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-700 bg-gray-200">
                    <td className="pl-2 pr-1 py-2 w-[80px]">{order.id}</td>
                    <td className="px-6 py-2 w-[100px]">{order.table}</td>
                    <td className="px-6 py-2 w-[200px]">{order.product}</td>
                    <td className="px-6 py-2 w-[200px]">{order.customer}</td>
                    <td className="px-6 py-2 w-[100px]">
                      <span
                        className={`px-2 py-2 text-xs rounded-full font-medium ${statusStyles[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </td>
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
