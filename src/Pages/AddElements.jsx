"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { PlusCircle, Trash2, RefreshCw, Upload } from "lucide-react";
const AddElements = () => {
  const [category, setCategory] = useState("");
  const [heading, setHeading] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [headings, setHeadings] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState({
    pic1: null,
    pic2: null,
    pic3: null,
  });
  const [imageFile, setImageFile] = useState([]);
  const [loading1, setLoading1] = useState(false);

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "",
  });
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const showToast = (message, type = "success") => {
    setToast({
      show: true,
      message,
      type,
    });
    setTimeout(
      () =>
        setToast({
          show: false,
          message: "",
          type: "",
        }),
      3000
    );
  };
  useEffect(() => {
    fetchAllData();
  }, []);
  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [categoriesRes, headingsRes, subCategoriesRes] = await Promise.all([
        axios.get(`${backendUrl}/api/cat/get`).catch((err) => {
          console.log("Categories API failed:", err.message);
          return {
            data: [],
          };
        }),
        axios.get(`${backendUrl}/api/cat/getHeading`).catch((err) => {
          console.log("Headings API failed:", err.message);
          return {
            data: [],
          };
        }),
        axios.get(`${backendUrl}/api/cat/getSubCategory`).catch((err) => {
          console.log("SubCategories API failed:", err.message);
          return {
            data: [],
          };
        }),
      ]);
      setCategories(categoriesRes.data.category);
      setHeadings(headingsRes.data.heading);
      setSubCategories(subCategoriesRes.data.subCategory);
    } catch (err) {
      console.error(" Error fetching data:", err);
      showToast("Error fetching data", "error");
      setCategories([]);
      setHeadings([]);
      setSubCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const addCategory = async (e) => {
    e.preventDefault();
    if (!category.trim()) return showToast("Please enter a category", "error");
    try {
      const res = await axios.post(`${backendUrl}/api/cat/add`, {
        name: category,
      });
      showToast(res.data.message || "Category added successfully");
      setCategory("");
      fetchAllData();
    } catch (err) {
      console.error(err);
      showToast(
        err.response?.data?.message || "Error adding category",
        "error"
      );
    }
  };

  const getImages = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/images/latest`);

      if (res.data.success) {
        setImageFile(res.data.images);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const uploadImage = async (e) => {
    e.preventDefault();
    setLoading1(true);

    if (!images.pic1 && !images.pic2 && !images.pic3) {
      return showToast("Please select at least one image", "error");
    }

    const formData = new FormData();
    if (images.pic1) formData.append("pic1", images.pic1);
    if (images.pic2) formData.append("pic2", images.pic2);
    if (images.pic3) formData.append("pic3", images.pic3);

    try {
      const res = await axios.post(`${backendUrl}/api/images/upload`, formData);
      showToast(res.data.message || "Images uploaded successfully");
      setImages({ pic1: null, pic2: null, pic3: null });
      fetchAllData();
    } catch (err) {
      console.error(err);
      showToast(
        err.response?.data?.message || "Error uploading images",
        "error"
      );
    } finally {
      setLoading1(false);
    }
  };

  const deleteImage = async (imageName) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;
    try {
      await axios.delete(`${backendUrl}/api/cat/deleteImage`, {
        data: { name: imageName },
      });
      showToast("Image deleted successfully");
      fetchAllData();
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || "Error deleting image", "error");
    }
  };

  const addHeading = async (e) => {
    e.preventDefault();
    if (!heading.trim()) return showToast("Please enter a heading", "error");
    try {
      const res = await axios.post(`${backendUrl}/api/cat/addHeading`, {
        name: heading,
      });
      showToast(res.data.message || "Heading added successfully");
      setHeading("");
      fetchAllData();
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || "Error adding heading", "error");
    }
  };
  const addSubCategory = async (e) => {
    e.preventDefault();
    if (!subCategory.trim())
      return showToast("Please enter a subcategory", "error");
    try {
      const res = await axios.post(`${backendUrl}/api/cat/addSubCategory`, {
        name: subCategory,
      });
      showToast(res.data.message || "SubCategory added successfully");
      setSubCategory("");
      fetchAllData();
    } catch (err) {
      console.error(err);
      showToast(
        err.response?.data?.message || "Error adding subcategory",
        "error"
      );
    }
  };
  const deleteCategory = async (name) => {
    if (!window.confirm("Are you sure you want to delete this category?"))
      return;
    try {
      const res = await axios.delete(`${backendUrl}/api/cat/delete`, {
        data: {
          name,
        },
      });
      if (res.data.success) {
        showToast("Category deleted successfully");
        fetchAllData();
      } else {
        console.log(name, res.data);
      }
    } catch (err) {
      console.error(err);
      showToast(
        err.response?.data?.message || "Error deleting category",
        "error"
      );
    }
  };
  const deleteHeading = async (name) => {
    if (!window.confirm("Are you sure you want to delete this heading?"))
      return;
    try {
      await axios.delete(`${backendUrl}/api/cat/deleteHeading`, {
        data: {
          name,
        },
      });
      showToast("Heading deleted successfully");
      fetchAllData();
    } catch (err) {
      console.error(err);
      showToast(
        err.response?.data?.message || "Error deleting heading",
        "error"
      );
    }
  };
  const deleteSubCategory = async (name) => {
    if (!window.confirm("Are you sure you want to delete this subcategory?"))
      return;
    try {
      await axios.delete(`${backendUrl}/api/cat/deleteSub`, {
        data: {
          name,
        },
      });
      showToast("SubCategory deleted successfully");
      fetchAllData();
    } catch (err) {
      console.error(err);
      showToast(
        err.response?.data?.message || "Error deleting subcategory",
        "error"
      );
    }
  };

  useEffect(() => {
    getImages();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      {toast.show && (
        <div
          className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${
            toast.type === "error"
              ? "bg-red-500 text-white"
              : "bg-green-500 text-white"
          }`}
        >
          {toast.message}
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            Manage Elements
          </h1>
          <p className="text-slate-600">
            Add and manage your categories, headings, and subcategories
          </p>

          <button
            onClick={fetchAllData}
            disabled={loading}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            Refresh Data
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">
              Add New Items
            </h2>

            {}
            <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
              <form onSubmit={addCategory} className="space-y-4">
                <div>
                  <label className="block text-slate-700 font-medium mb-2">
                    Add Category
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Category..."
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center cursor-pointer justify-center gap-2 w-full py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  <PlusCircle size={18} /> Add Category
                </button>
              </form>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
              <form onSubmit={addSubCategory} className="space-y-4">
                <div>
                  <label className="block text-slate-700 font-medium mb-2">
                    Add SubCategory
                  </label>
                  <input
                    type="text"
                    placeholder="Enter SubCategory..."
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center cursor-pointer justify-center gap-2 w-full py-3 bg-violet-600 text-white font-semibold rounded-lg hover:bg-violet-700 transition-colors"
                >
                  <PlusCircle size={18} /> Add SubCategory
                </button>
              </form>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
              <form onSubmit={addHeading} className="space-y-4">
                <div>
                  <label className="block text-slate-700 font-medium mb-2">
                    Add Heading
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Heading..."
                    value={heading}
                    onChange={(e) => setHeading(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center cursor-pointer justify-center gap-2 w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <PlusCircle size={18} /> Add Heading
                </button>
              </form>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
              <h3 className="text-lg font-semibold text-orange-700 mb-4 flex items-center gap-2">
                Upload Images (3 Slots)
              </h3>

              <form onSubmit={uploadImage} className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                  {["pic1", "pic2", "pic3"].map((key) => (
                    <label
                      key={key}
                      htmlFor={key}
                      className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-all"
                    >
                      {images[key] ? (
                        <img
                          src={URL.createObjectURL(images[key])}
                          alt="Preview"
                          className="w-full h-full object-cover rounded-xl"
                        />
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-slate-500 mb-2" />
                          <span className="text-slate-600 font-medium">
                            Upload
                          </span>
                        </>
                      )}
                      <input
                        id={key}
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setImages((prev) => ({
                            ...prev,
                            [key]: e.target.files[0],
                          }))
                        }
                        className="hidden"
                      />
                    </label>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={loading1}
                  className="flex cursor-pointer items-center justify-center gap-2 w-full py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors"
                >
                  {loading1 ? "" : <PlusCircle size={18} />}
                  {loading1 ? (
                    <div className="flex items-center justify-center ">
                      <RefreshCw className="w-8 h-8 animate-spin text-slate-400" />
                      <span className="ml-2 text-slate-600">Loading...</span>
                    </div>
                  ) : (
                    "Upload All Images"
                  )}
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">
              Current Items
            </h2>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <RefreshCw className="w-8 h-8 animate-spin text-slate-400" />
                <span className="ml-2 text-slate-600">Loading...</span>
              </div>
            ) : (
              <>
                {}
                <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
                  <h3 className="text-lg font-semibold text-emerald-700 mb-4 flex items-center gap-2">
                    Categories (
                    {Array.isArray(categories) ? categories.length : 0})
                  </h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {!Array.isArray(categories) || categories.length === 0 ? (
                      <p className="text-slate-500 italic">
                        No categories found
                      </p>
                    ) : (
                      categories.map((cat) => (
                        <div
                          key={cat._id}
                          className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg border border-emerald-100"
                        >
                          <span className="text-gray-800 font-medium">
                            {cat}
                          </span>
                          <button
                            onClick={() => deleteCategory(cat)}
                            className="p-2 text-red-500 cursor-pointer hover:bg-red-100 cursor-pointer rounded-lg transition-colors"
                            title="Delete category"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
                <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
                  <h3 className="text-lg font-semibold text-violet-700 mb-4 flex items-center gap-2">
                    SubCategories (
                    {Array.isArray(subCategories) ? subCategories.length : 0})
                  </h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {!Array.isArray(subCategories) ||
                    subCategories.length === 0 ? (
                      <p className="text-slate-500 italic">
                        No subcategories found
                      </p>
                    ) : (
                      subCategories.map((subCat) => (
                        <div
                          key={subCat.id || subCat._id}
                          className="flex items-center justify-between p-3 bg-violet-50 rounded-lg border border-violet-100"
                        >
                          <span className="text-slate-800 font-medium">
                            {subCat}
                          </span>
                          <button
                            onClick={() => deleteSubCategory(subCat)}
                            className="p-2 text-red-500 hover:bg-red-100 cursor-pointer rounded-lg transition-colors"
                            title="Delete subcategory"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
                {}
                <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
                  <h3 className="text-lg font-semibold text-blue-700 mb-4 flex items-center gap-2">
                    Headings ({Array.isArray(headings) ? headings.length : 0})
                  </h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {!Array.isArray(headings) || headings.length === 0 ? (
                      <p className="text-slate-500 italic">No headings found</p>
                    ) : (
                      headings.map((head) => (
                        <div
                          key={head.id || head._id}
                          className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100"
                        >
                          <span className="text-slate-800 font-medium">
                            {head}
                          </span>
                          <button
                            onClick={() => deleteHeading(head)}
                            className="p-2 text-red-500 cursor-pointer hover:bg-red-100 rounded-lg transition-colors"
                            title="Delete heading"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default AddElements;
