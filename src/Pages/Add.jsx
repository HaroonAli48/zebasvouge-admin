"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  X,
  ImageIcon,
  Package,
  Palette,
  Star,
  TrendingUp,
} from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";
import Loader from "../components/Loader";
export default function Add() {
  const [images, setImages] = useState([null, null, null, null]);
  const [files, setFiles] = useState([null, null, null, null]);
  const [colors, setColors] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [price, setPrice] = useState("");
  const [selectedColor, setSelectedColor] = useState("#000000");
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [isBestseller, setIsBestseller] = useState(false);
  const [isHotSeller, setIsHotSeller] = useState(false);
  const [loading, setLoading] = useState(false);
  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:8080";
  const [categories, setCategories] = useState([]);
  const [sub, setSub] = useState([]);
  const [headings, setHeadings] = useState([]);
  const [type, setType] = useState([]);

  const handleImageChange = (e, index) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const preview = URL.createObjectURL(file);
      const newImages = [...images];
      const newFiles = [...files];
      newImages[index] = preview;
      newFiles[index] = file;
      setImages(newImages);
      setFiles(newFiles);
    }
  };
  const removeImage = (index) => {
    const newImages = [...images];
    const newFiles = [...files];
    newImages[index] = null;
    newFiles[index] = null;
    setImages(newImages);
    setFiles(newFiles);
  };
  const addColor = () => {
    if (!colors.includes(selectedColor)) {
      setColors([...colors, selectedColor]);
    }
  };

  const getCategory = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/cat/get");
      if (res.data.success) {
        setCategories(res.data.category);
      } else {
        console.log(res.data.category);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const getSubCategory = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/cat/getSubCategory");
      if (res.data.success) {
        setSub(res.data.subCategory);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const getHeading = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/cat/getHeading");
      if (res.data.success) {
        setHeadings(res.data.heading);
      }
    } catch (er) {
      console.log(er);
    }
  };

  const removeColor = (colorToRemove) => {
    setColors(colors.filter((color) => color !== colorToRemove));
  };
  const add = async () => {
    if (!colors.includes(selectedColor)) {
      setColors([...colors, selectedColor]);
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("price", price);
      formData.append("sizes", JSON.stringify(selectedSizes));
      formData.append("colours", JSON.stringify(colors));
      formData.append("type", JSON.stringify(type));

      files.forEach((file) => {
        if (file) formData.append("images", file);
      });
      const res = await axios.post(backendUrl + "/api/product/add", formData);
      console.log(res.data);
      if (res.data.success) {
        toast.success("Product added successfully");
        setName("");
        setDescription("");
        setCategory("");
        setSubCategory("");
        setPrice("");
        setColors([]);
        setSelectedSizes([]);
        setImages([null, null, null, null]);
        setFiles([null, null, null, null]);
        setIsBestseller(false);
        setIsHotSeller(false);
        setType("");
      }
    } catch (err) {
      console.log(err);
      alert("Error adding product. Check console.");
    } finally {
      setLoading(false);
    }
  };
  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  useEffect(() => {
    getCategory();
    getSubCategory();
    getHeading();
  }, []);

  const sizes = ["S", "M", "L", "XL", "XXL", "Custom"];
  return (
    <div className="min-h-screen max-w-screen p-4 md:p-8">
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-20">
          <Loader />
        </div>
      )}
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-slate-900 to-gray-600 p-6 text-white">
            <div className="flex items-center gap-3">
              <Package className="w-8 h-8" />
              <h1 className="text-2xl font-bold">Add New Product</h1>
            </div>
            <p className="text-slate-300 mt-2">
              Create and customize your product listing
            </p>
          </div>

          <div className="px-2 py-6 sm:p-8">
            {}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.1,
              }}
              className="mb-8"
            >
              <div className="flex items-center gap-2 mb-4">
                <ImageIcon className="w-5 h-5 text-slate-600" />
                <h2 className="text-lg font-semibold text-slate-800">
                  Product Images
                </h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((img, index) => (
                  <motion.div
                    key={index}
                    whileHover={{
                      scale: 1.02,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    className="relative"
                  >
                    <label className="block h-32 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-slate-400 transition-colors bg-slate-50 hover:bg-slate-100">
                      {img ? (
                        <div className="relative h-full">
                          <img
                            src={img || "/placeholder.svg"}
                            alt="preview"
                            className="h-full w-full object-cover rounded-xl"
                          />
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              removeImage(index);
                            }}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400">
                          <Upload className="w-8 h-8 mb-2" />
                          <span className="text-sm">Upload</span>
                        </div>
                      )}
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => handleImageChange(e, index)}
                      />
                    </label>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {}
            <div className="space-y-6">
              <label className="font-medium">Product Name</label>
              <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border cursor-pointer border-slate-300 rounded-xl p-4 focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />

              <label className="font-medium">Product Description</label>
              <textarea
                placeholder="Product Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="3"
                className="w-full border cursor-pointer border-slate-300 rounded-xl p-4 focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />

              <label className="font-medium">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-4 focus:ring-2 focus:ring-slate-500 focus:border-transparent cursor-pointer"
              >
                <option value="">Select Category</option>
                {categories.map((category) => (
                  <option value={category}>{category}</option>
                ))}
              </select>

              <label className="font-medium">Subcategory</label>
              <select
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-4 focus:ring-2 focus:ring-slate-500 focus:border-transparent cursor-pointer"
              >
                <option value="">Select Subcategory</option>
                {sub.map((su) => (
                  <option value={su}>{su}</option>
                ))}
              </select>

              <label className="font-medium">Price</label>
              <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border cursor-pointer border-slate-300 rounded-xl p-4 focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />

              <div>
                <p className="font-medium mb-2">Available Sizes</p>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => toggleSize(size)}
                      className={`px-4 py-2 rounded-lg border cursor-pointer ${
                        selectedSizes.includes(size)
                          ? "bg-slate-900 text-white"
                          : "bg-white text-slate-800"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Palette className="w-5 h-5 text-slate-600" />
                  <p className="font-medium">Colors</p>
                </div>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-12 h-12 rounded-lg border cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={addColor}
                    className="px-4 py-2 rounded-lg bg-slate-900 text-white cursor-pointer"
                  >
                    Add Color
                  </button>
                </div>
                <div className="flex gap-2 mt-3 flex-wrap">
                  {colors.map((color, index) => (
                    <div
                      key={index}
                      className="relative w-12 h-12 rounded-lg border overflow-hidden"
                      style={{
                        backgroundColor: color,
                      }}
                    >
                      <button
                        onClick={() => removeColor(color)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-medium mb-2">Product Tags</p>
                <div className="flex flex-wrap gap-2">
                  {headings.map((head, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => {
                        if (type.includes(head)) {
                          setType(type.filter((t) => t !== head));
                        } else {
                          setType([...type, head]);
                        }
                      }}
                      className={`px-4 py-2 rounded-full border cursor-pointer transition-all ${
                        type.includes(head)
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-800 border-slate-300 hover:bg-slate-100"
                      }`}
                    >
                      <Star className="inline-block w-4 h-4 mr-1" />
                      {head}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.98,
              }}
              onClick={add}
              disabled={loading}
              className="w-full bg-gradient-to-r from-slate-900 to-slate-700 text-white py-4 rounded-xl font-semibold text-lg hover:from-slate-800 hover:to-slate-600 transition-all shadow-lg mt-6 cursor-pointer"
            >
              {loading ? <Loader /> : "Add Product"}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
