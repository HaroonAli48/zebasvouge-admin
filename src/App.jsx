import React from "react";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./Pages/Home";
import Add from "./Pages/Add";
import Sidebar from "./components/SideBar";
import { ToastContainer } from "react-toastify";
import List from "./Pages/List";
import Orders from "./Pages/Orders";
import AddElements from "./Pages/AddElements";
import Login from "./Pages/Login";
export const backendUrl = import.meta.env.VITE_BACKEND_URL;
export const currency = "PKR ";
import { useEffect, useState } from "react";

const App = () => {
  const [token, setToken] = useState(
    localStorage.getItem("token") ? localStorage.getItem("token") : ""
  );

  useEffect(() => {
    localStorage.setItem("token", token);
  }, [token]);
  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <ToastContainer />
      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <>
          <Sidebar setToken={setToken} />
          <div className="flex-1 overflow-y-auto p-1 sm:p-6 text-gray-600 text-base leading-relaxed">
            <Routes>
              <Route path="/login" element={<Login setToken={setToken} />} />
              <Route path="/" element={<Add />} />
              <Route path="/add-product" element={<Add />} />
              <Route path="/products" element={<List />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/add-elements" element={<AddElements />} />
            </Routes>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
