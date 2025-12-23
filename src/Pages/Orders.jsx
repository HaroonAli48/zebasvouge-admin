"use client";

import { useEffect, useState } from "react";
import {
  Edit,
  Trash2,
  TriangleAlert,
  Package,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";

export default function Orders() {
  const [orderList, setOrderList] = useState([]);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/order/get");
      if (res.data.success) {
        setOrderList(res.data.orders);
        console.log(res.data.orders);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    setOrderList(orderList.filter((order) => order._id !== id));
    try {
      const res = await axios.post(backendUrl + "/api/order/delete", { id });
      if (res.data.success) {
        toast.success("Order deleted successfully");
        fetchOrders();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    setOrderList(
      orderList.map((order) =>
        order._id === id ? { ...order, status: newStatus } : order
      )
    );
    try {
      const res = await axios.post(backendUrl + "/api/order/updateStatus", {
        id,
        status: newStatus,
      });
      if (res.data.success) {
        fetchOrders();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "processing":
        return <Package className="h-4 w-4 text-blue-500" />;
      case "shipped":
        return <Package className="h-4 w-4 text-purple-500" />;
      case "delivered":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "cancelled":
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "processing":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "shipped":
        return "bg-purple-100 text-purple-800 border-purple-300";
      case "delivered":
        return "bg-green-100 text-green-800 border-green-300";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return orderList.length > 0 ? (
    <div className="min-h-full p-4 sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="space-y-6 shadow-xl rounded-3xl bg-white"
      >
        <div
          className="p-6 shadow-lg"
          style={{
            background: "linear-gradient(to right, #1e293b, #334155, #475569)",
            color: "white",
            borderTopLeftRadius: "1.5rem",
            borderTopRightRadius: "1.5rem",
          }}
        >
          <h1 className="text-2xl font-bold mb-2">Order Management</h1>
          <p className="text-slate-200">
            Track and manage customer orders efficiently
          </p>
        </div>

        <div className="space-y-4 p-4">
          {orderList.map((order, index) => (
            <motion.div
              key={order._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="group overflow-hidden cursor-pointer border border-slate-300 rounded-lg bg-white shadow hover:shadow-lg transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex items-center gap-1 text-xs px-2 py-1 rounded border ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {getStatusIcon(order.status)}
                      <span className="capitalize">{order.status}</span>
                    </div>{" "}
                    Order Id # {order._id}
                  </div>
                  <div className="text-sm text-gray-500">
                    {new Date(order.date).toLocaleDateString()}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-600">Customer</p>
                    <p className="font-medium">
                      {order.address.firstName} {order.address.lastName}
                    </p>
                    <p className="text-sm text-gray-500">
                      <span className="text-md text-gray-600 font-bold">
                        Phone:{" "}
                      </span>
                      {order.address.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Shipping Address</p>
                    <p className="text-sm text-gray-700 line-clamp-2">
                      {order.address.address}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">
                    Items ({order.items.length})
                  </p>
                  <div className="space-y-1">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <div className="flex flex-col">
                          <span>
                            {item.qty} x {item.name}
                          </span>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-md font-semibold">
                              Size:{" "}
                              <span className="ml-1 font-normal">
                                {item.size}
                              </span>
                            </span>

                            <span className="text-gray-400">|</span>

                            <span className="text-md font-semibold flex items-center gap-2">
                              Colour:
                              <span
                                className="rounded-full w-5 h-5 border shadow-sm"
                                style={{ backgroundColor: item.colour }}
                              ></span>
                            </span>
                          </div>
                        </div>
                        <span>PKR {item.price * item.qty}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">
                      PKR {order.amount}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusUpdate(order._id, e.target.value)
                      }
                      className="cursor-pointer text-xs border rounded px-2 py-1 hover:bg-gray-50"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>

                    <button
                      onClick={() => handleDelete(order._id)}
                      className="flex cursor-pointer items-center px-3 py-1 text-sm border rounded hover:bg-red-100"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  ) : (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="space-y-6 shadow-xl rounded-3xl bg-white"
    >
      <div
        className="p-6 shadow-lg"
        style={{
          background: "linear-gradient(to right, #1e293b, #334155, #475569)",
          color: "white",
          borderTopLeftRadius: "1.5rem",
          borderTopRightRadius: "1.5rem",
        }}
      >
        <h1 className="text-2xl font-bold mb-2">Order Management</h1>
        <p className="text-slate-200">
          Track and manage customer orders efficiently
        </p>
      </div>
      <div className="flex flex-col items-center justify-center p-10">
        <TriangleAlert className="w-16 h-16 text-gray-400 mb-4" />
        <h2 className="text-xl font-bold mb-4">No Orders Found</h2>
        <p className="text-gray-600">It seems you don't have any orders yet.</p>
      </div>
    </motion.div>
  );
}
