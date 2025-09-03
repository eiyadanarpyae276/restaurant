import React from 'react';
import { motion } from "framer-motion";
import Sidebar from "../components/shared/Sidebar";
import Header from "../components/shared/Header";
import Greeting from "../components/dashboard/Greeting";
import Card from "../components/dashboard/Card";
import RecentOrders from '../components/dashboard/RecentOrders';
import PopularProducts from '../components/dashboard/PopularProducts';
import SalesOverviewChart from "../components/dashboard/SalesOverviewChart";
import CategoryDistributionChart from "../components/dashboard/CategoryDistributionChart";

// icons
import { BarChart2, ShoppingBag, Users, Zap } from "lucide-react";

function Dashboard() {
  return (
    <div className="flex h-screen bg-slate-200">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        <div className="sticky top-0 z-10 bg-white">
          <Header />
        </div>

        <div className="flex-1 overflow-y-auto">

          <Greeting/>

          {/* cards */}
          <div className="w-full mx-auto py-6 px-4 lg:px-8">
            <motion.div
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <Card title="Total Sales"        icon={Zap}          number={512} footerNum={1.6} color="#a6a560" />
              <Card title="New Users"          icon={Users}        number={512} footerNum={1.6} color="#a68360" />
              <Card title="Total Products"     icon={ShoppingBag}  number={512} footerNum={1.6} color="#7aa660" />
              <Card title="Conversion Rate"    icon={BarChart2}    number={512} footerNum={1.6} color="#66999c" />
            </motion.div>
          </div>

          {/* recent orders and popular products  */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-4 lg:px-8 mb-8">
            <div className="bg-white rounded-lg p-6">
              <RecentOrders/>
            </div>
            <div className="bg-white rounded-lg p-6">
              <PopularProducts/>
            </div>
          </div>


          {/* charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-4 lg:px-8 mb-8">
            <div className="bg-white rounded-lg p-6">
              <SalesOverviewChart />
            </div>
            <div className="bg-white rounded-lg p-6">
              <CategoryDistributionChart />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;
