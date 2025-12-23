"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import { Menu, X } from "lucide-react";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const salesData = [
    { month: "Jan", sales: 4000 },
    { month: "Feb", sales: 30 },
    { month: "Mar", sales: 15000 },
    { month: "May", sales: 5000 },
  ];

  const categoryData = [
    { name: "Men", value: 400 },
    { name: "Women", value: 300 },
    { name: "Kids", value: 200 },
  ];

  const COLORS = ["#2563eb", "#16a34a", "#f59e0b"];

  return (
    <div className="max-h-screen flex">
      <main className="flex-1">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-between items-center mb-6 lg:mb-8"
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-md hover:bg-white/80 backdrop-blur-sm"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-2xl lg:text-3xl font-bold">Dashboard</h1>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
          {[
            {
              title: "Total Sales",
              value: "$45,230",
              change: "+12% from last week",
              color: "text-green-600",
            },
            {
              title: "Orders Today",
              value: "342",
              change: "-3% from yesterday",
              color: "text-red-600",
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-4 lg:p-6 border border-gray-100"
            >
              <h2 className="text-gray-600 text-sm lg:text-base">
                {stat.title}
              </h2>
              <p className="text-xl lg:text-2xl font-bold">{stat.value}</p>
              <span className={`${stat.color} text-xs lg:text-sm`}>
                {stat.change}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6 mb-6 lg:mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-4 lg:p-6"
          >
            <h2 className="font-semibold mb-4 text-sm lg:text-base">
              Sales Trends
            </h2>
            <ResponsiveContainer
              width="100%"
              height={200}
              className="lg:!h-[250px]"
            >
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#2563eb"
                  strokeWidth={3}
                  dot={{ r: 5, strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Orders by Category */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl shadow-lg p-4 lg:p-6"
          >
            <h2 className="font-semibold mb-4 text-sm lg:text-base">
              Orders by Category
            </h2>
            <ResponsiveContainer
              width="100%"
              height={200}
              className="lg:!h-[250px]"
            >
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  outerRadius={80}
                  className="lg:!r-[100px]"
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white rounded-2xl shadow-lg p-4 lg:p-6"
        >
          <h2 className="font-semibold mb-4 text-sm lg:text-base">
            Recent Orders
          </h2>
          <div className="overflow-x-auto -mx-4 lg:mx-0">
            <div className="inline-block min-w-full px-4 lg:px-0">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 text-xs lg:text-sm">
                    <th className="p-2 lg:p-3 rounded-tl-lg">Order ID</th>
                    <th className="p-2 lg:p-3">Customer</th>
                    <th className="p-2 lg:p-3">Product</th>
                    <th className="p-2 lg:p-3">Amount</th>
                    <th className="p-2 lg:p-3">Status</th>
                    <th className="p-2 lg:p-3 rounded-tr-lg">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      id: "#1023",
                      customer: "Ayesha Khan",
                      product: "Denim Jacket",
                      amount: "$120",
                      status: "Delivered",
                      date: "Sep 5, 2025",
                    },
                    {
                      id: "#1024",
                      customer: "Ali Raza",
                      product: "Sneakers",
                      amount: "$90",
                      status: "Pending",
                      date: "Sep 4, 2025",
                    },
                    {
                      id: "#1025",
                      customer: "Sara Ahmed",
                      product: "Leather Bag",
                      amount: "$250",
                      status: "Processing",
                      date: "Sep 3, 2025",
                    },
                  ].map((order, i) => (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + i * 0.5 }}
                      className="border-b last:border-0 border-gray-200 hover:bg-gray-50"
                    >
                      <td className="p-2 lg:p-3 font-medium text-gray-800 text-xs lg:text-sm">
                        {order.id}
                      </td>
                      <td className="p-2 lg:p-3 text-xs lg:text-sm">
                        {order.customer}
                      </td>
                      <td className="p-2 lg:p-3 text-xs lg:text-sm">
                        {order.product}
                      </td>
                      <td className="p-2 lg:p-3 text-xs lg:text-sm">
                        {order.amount}
                      </td>
                      <td className="p-2 lg:p-3">
                        <span
                          className={`px-2 lg:px-3 py-1 rounded-full text-xs font-semibold
                    ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="p-2 lg:p-3 text-gray-500 text-xs lg:text-sm">
                        {order.date}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
