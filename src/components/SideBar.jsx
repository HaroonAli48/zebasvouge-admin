"use client";

import { motion } from "framer-motion";
import {
  Package,
  ShoppingCart,
  Box,
  ScrollText,
  Plus,
  PlusCircle,
  X,
} from "lucide-react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Sidebar({ setToken }) {
  const location = useLocation();
  const Navigate = useNavigate();

  const menuItems = [
    { name: "Add Product", icon: Package, path: "/add-product" },
    { name: "List", icon: ScrollText, path: "/products" },
    { name: "Orders", icon: ShoppingCart, path: "/orders" },
    { name: "Edit Elements", icon: PlusCircle, path: "/add-elements" },
  ];

  return (
    <div className="w-[18%]  bg-white h-screen flex flex-col shadow-lg">
      <div className=" hidden sm:block md:hidden lg:block bg-gray-800 p-6">
        <h1 className="hidden sm:block md:hidden lg:block font-bold text-blue-500">
          Zebasvouge
        </h1>
      </div>

      <nav className="flex-1 p-1 sm:p-6">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <li key={item.name}>
                <Link to={item.path}>
                  <motion.button
                    whileHover={{ x: 4 }}
                    className={`w-full cursor-pointer flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-600 border-l-4 border-blue-500"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="hidden sm:block md:hidden lg:block sm:font-medium">
                      {item.name}
                    </span>
                  </motion.button>
                </Link>
              </li>
            );
          })}
          <motion.button
            onClick={() => {
              setToken("");
              toast.success("Logged out successfully");
            }}
            whileHover={{ x: 4 }}
            className="w-full flex items-center justify-center sm:justify-start gap-2 p-2 sm:p-3 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 block sm:hidden" />

            <span className="hidden sm:block text-sm sm:text-base font-medium">
              Logout
            </span>
          </motion.button>
        </ul>
      </nav>
    </div>
  );
}
