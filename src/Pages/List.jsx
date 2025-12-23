"use client";

import { useEffect, useState } from "react";
import { Edit, Trash2, TriangleAlert } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";

export default function List() {
  const [productList, setProductList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({});
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const token = localStorage.getItem("token") || "";

  const getList = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/product/list");
      if (res.data.success) {
        setProductList(res.data.products);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/cat/get");
      console.log(response.data);

      if (response.data.success) setCategories(response.data.category);
      else toast.error(response.data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const fetchSubCategories = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/cat/getSubCategory");
      if (response.data.success) setSubCategories(response.data.subCategory);
      else toast.error(response.data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleEdit = (index) => {
    const selected = productList[index];
    setEditData({
      _id: selected._id,
      name: selected.name || "",
      description: selected.description || "",
      price: selected.price || "",
      discount: selected.discount || 0,
      category: selected.category || "",
      subCategory: selected.subCategory || "",
      sizes: selected.sizes || [],
      colours: selected.colours || [],
      bestseller: selected.bestseller || false,
      hotSeller: selected.hotSeller || false,
      stock: selected.stock || false,
    });
    setEditIndex(index);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const saveUpdate = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        backendUrl + "/api/product/edit",
        {
          id: editData._id,
          name: editData.name,
          description: editData.description,
          price: parseFloat(Number(editData.price).toFixed(2)),
          discount: parseFloat(Number(editData.discount).toFixed(2)) || 0,
          category: editData.category,
          subCategory: editData.subCategory,
          sizes: editData.sizes,
          colours: editData.colours,
          bestseller: editData.bestseller,
          hotSeller: editData.hotSeller,
          stock: editData.stock,
        },
        { headers: { token } }
      );

      if (res.data.success) {
        toast.success("Product updated successfully");
        setEditIndex(null);
        getList();
      } else toast.error(res.data.message);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.post(backendUrl + "/api/product/remove", { id });
      if (res.data.success) {
        setProductList(productList.filter((product) => product._id !== id));
        toast.success("Product deleted successfully");
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getList();
    fetchCategories();
    fetchSubCategories();
  }, []);

  return productList.length > 0 ? (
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
          <h1 className="text-2xl font-bold mb-2">Product Management</h1>
          <p className="text-slate-200">
            Manage and organize your product inventory
          </p>
        </div>

        <div className="space-y-4 p-4">
          {productList.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="group overflow-hidden border p-5 bg-white border-slate-300 rounded-lg bg-white shadow hover:shadow-lg transition-all duration-300"
            >
              {editIndex === index ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block mb-1 font-medium text-gray-700">
                        Product Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={editData.name}
                        onChange={handleChange}
                        placeholder="Enter product name"
                        className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 font-medium text-gray-700">
                        Price
                      </label>
                      <input
                        type="number"
                        name="price"
                        value={editData.price}
                        onChange={handleChange}
                        placeholder="Enter price"
                        className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 font-medium text-gray-700">
                        Discount
                      </label>
                      <input
                        type="number"
                        name="discount"
                        value={editData.discount}
                        onChange={handleChange}
                        placeholder="Enter discount"
                        className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 font-medium text-gray-700">
                        Category
                      </label>
                      <select
                        name="category"
                        value={editData.category}
                        onChange={handleChange}
                        className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                      >
                        <option value="">Select Category</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block mb-1 font-medium text-gray-700">
                        Subcategory
                      </label>
                      <select
                        name="subCategory"
                        value={editData.subCategory}
                        onChange={handleChange}
                        className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                      >
                        <option value="">Select Subcategory</option>
                        {subCategories.map((sub) => (
                          <option key={sub} value={sub}>
                            {sub}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className="block mb-2 font-medium text-gray-700">
                      Sizes
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {["S", "M", "L", "XL", "XXL"].map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            const exists = editData.sizes?.includes(size);
                            const updated = exists
                              ? editData.sizes.filter((s) => s !== size)
                              : [...(editData.sizes || []), size];
                            setEditData({ ...editData, sizes: updated });
                          }}
                          className={`px-3 py-1.5 rounded-lg border cursor-pointer transition ${
                            editData.sizes?.includes(size)
                              ? "bg-blue-600 text-white border-blue-600"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className="block mb-2 font-medium text-gray-700">
                      Colours
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {editData.colours?.map((color, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            type="color"
                            value={color}
                            onChange={(e) => {
                              const updated = [...editData.colours];
                              updated[idx] = e.target.value;
                              setEditData({ ...editData, colours: updated });
                            }}
                            className="w-10 h-10 border rounded cursor-pointer"
                          />
                          <button
                            onClick={() => {
                              const updated = [...editData.colours];
                              updated.splice(idx, 1);
                              setEditData({ ...editData, colours: updated });
                            }}
                            className="text-red-600 hover:text-red-800 text-sm cursor-pointer"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() =>
                          setEditData({
                            ...editData,
                            colours: [...(editData.colours || []), "#000000"],
                          })
                        }
                        className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm cursor-pointer"
                      >
                        + Add Color
                      </button>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className="block mb-2 font-medium text-gray-700">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={editData.description}
                      onChange={handleChange}
                      placeholder="Enter product description (supports markdown)"
                      rows={4}
                      className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-6 mt-4">
                    {[
                      { key: "bestseller", label: "Bestseller" },
                      { key: "hotSeller", label: "Hot Seller" },
                      { key: "stock", label: "In Stock" },
                    ].map((checkbox) => (
                      <label
                        key={checkbox.key}
                        className="flex items-center gap-2 cursor-pointer text-gray-700"
                      >
                        <input
                          type="checkbox"
                          checked={editData[checkbox.key]}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              [checkbox.key]: e.target.checked,
                            })
                          }
                          className="cursor-pointer accent-blue-600"
                        />
                        {checkbox.label}
                      </label>
                    ))}
                  </div>

                  <div className="flex gap-4 mt-6">
                    <button
                      disabled={loading}
                      onClick={saveUpdate}
                      className={`px-5 py-2.5 rounded-lg text-white font-medium transition cursor-pointer ${
                        loading
                          ? "bg-green-400"
                          : "bg-green-600 hover:bg-green-700"
                      }`}
                    >
                      {loading ? "Saving..." : "Save"}
                    </button>
                    <button
                      onClick={() => setEditIndex(null)}
                      className="bg-gray-400 hover:bg-gray-500 text-white px-5 py-2.5 rounded-lg font-medium cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col sm:flex-row">
                  <div className="relative w-full sm:w-48 h-48 sm:h-32 flex-shrink-0">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 rounded-t-lg sm:rounded-l-lg sm:rounded-t-none"
                    />
                  </div>

                  <div className="flex-1 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg">
                          {product.name}
                        </h3>
                        <span className="text-xs text-gray-500 border border-gray-300 px-2 py-0.5 rounded">
                          Category : {product.category}
                        </span>
                      </div>

                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        <span className="font-bold">Sub Category :</span>{" "}
                        {product.subCategory}
                      </p>
                      <p className="text-gray-600 text-sm mb-3 flex gap-2 line-clamp-2">
                        <span className="font-bold">Type : </span>
                        {""}
                        {product.type.map((t, i) => (
                          <span key={i}>
                            {" "}
                            {t} {i < product.type.length - 1 && ", "}
                          </span>
                        ))}
                      </p>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        <span className="font-bold">Description:</span>{" "}
                        {product.description}
                        {product.description.length > 100 && "..."}
                      </p>

                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xl font-bold">
                          PKR {product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            PKR {product.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex cursor-pointer gap-2 mt-3 sm:mt-0 sm:ml-6 flex-wrap">
                      <button
                        onClick={() => handleEdit(index)}
                        className="flex cursor-pointer items-center px-3 py-1 text-sm border rounded hover:bg-red-100 w-full sm:w-auto justify-center"
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="flex cursor-pointer items-center px-3 py-1 text-sm border rounded hover:bg-red-100 w-full sm:w-auto justify-center"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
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
        <h1 className="text-2xl font-bold mb-2">Product Management</h1>
        <p className="text-slate-200">
          Manage and organize your product inventory
        </p>
      </div>
      <div className="flex flex-col items-center justify-center p-10 text-center">
        <TriangleAlert className="w-16 h-16 text-gray-400 mb-4" />
        <h2 className="text-xl font-bold mb-4">No Products Found</h2>
        <p className="text-gray-600 max-w-xs">
          It seems you don't have any products in your inventory.
        </p>
      </div>
    </motion.div>
  );
}
