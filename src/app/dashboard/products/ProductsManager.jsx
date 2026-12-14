"use client";

import { useState } from "react";
import {
  FiPlus,
  FiSearch,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiX,
  FiImage,
  FiDollarSign,
  FiTag,
  FiInfo,
  FiHelpCircle,
  FiPackage,
  FiStar,
  FiShoppingBag,
  FiMessageSquare,
  FiUploadCloud,
  FiCheck,
  FiAlertCircle,
  FiSave,
  FiList,
  FiChevronDown,
  FiToggleLeft,
  FiToggleRight,
} from "react-icons/fi";

import {
  addProduct,
  updateProduct,
  deleteProduct,
} from "@/actions/server/Product";
import Swal from "sweetalert2";

const SIZE_OPTIONS = [
  "Newborn",
  "0-3 Months",
  "3-6 Months",
  "6-12 Months",
  "1-2 Years",
  "2-3 Years",
  "3-4 Years",
  "4-5 Years",
  "5-6 Years",
  "6-7 Years",
  "7-8 Years",
  "Small",
  "Medium",
  "Large",
  "XL",
  "XXL",
];

const COLOR_OPTIONS = [
  "Red",
  "Blue",
  "Black",
  "White",
  "Pink",
  "Yellow",
  "Green",
  "Orange",
  "Purple",
  "Brown",
  "Grey",
  "Multicolor",
];

const EMPTY_FORM = {
  title: "",
  bangla: "",
  image: "",
  price: "",
  discount: "0",
  sizes: [],
  color: [],
  description: "",
  info: [],
  qna: [],
  isActive: true,
};

export default function ProductsManager({ initialProducts }) {
  const [products, setProducts] = useState(initialProducts || []);

  const [modal, setModal] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState(EMPTY_FORM);

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInput = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const closeModal = () => {
    if (loading) return;

    setModal("");
    setSelectedProduct(null);
    setImageFile(null);
    setPreview("");
    setError("");
    setForm({ ...EMPTY_FORM });
  };

  const openAddModal = () => {
    setSelectedProduct(null);
    setForm({ ...EMPTY_FORM });
    setImageFile(null);
    setPreview("");
    setError("");
    setModal("add");
  };

  const openEditModal = (product) => {
    setSelectedProduct(product);

    setForm({
      title: product.title || "",
      bangla: product.bangla || "",
      image: product.image || "",
      price: product.price ?? "",
      discount: product.discount ?? 0,
      sizes: Array.isArray(product.sizes) ? [...product.sizes] : [],
      color: Array.isArray(product.color) ? [...product.color] : [],
      description: product.description || "",
      info: Array.isArray(product.info) ? [...product.info] : [],
      qna: Array.isArray(product.qna)
        ? product.qna.map((item) => ({
            question: item.question || "",
            answer: item.answer || "",
          }))
        : [],
      isActive: product.isActive !== false,
    });

    setPreview(product.image || "");
    setImageFile(null);
    setError("");
    setModal("edit");
  };

  const handleVariation = (field, value) => {
    if (!value) return;

    setForm((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field]
        : [...prev[field], value],
    }));
  };

  const removeVariation = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].filter((item) => item !== value),
    }));
  };

  const addInfo = () => {
    setForm((prev) => ({
      ...prev,
      info: [...prev.info, ""],
    }));
  };

  const updateInfo = (index, value) => {
    setForm((prev) => ({
      ...prev,
      info: prev.info.map((item, i) => (i === index ? value : item)),
    }));
  };

  const removeInfo = (index) => {
    setForm((prev) => ({
      ...prev,
      info: prev.info.filter((_, i) => i !== index),
    }));
  };

  const addQuestion = () => {
    setForm((prev) => ({
      ...prev,
      qna: [...prev.qna, { question: "", answer: "" }],
    }));
  };

  const updateQna = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      qna: prev.qna.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const removeQuestion = (index) => {
    setForm((prev) => ({
      ...prev,
      qna: prev.qna.filter((_, i) => i !== index),
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (!file.type.startsWith("image/")) {
        setError("Please select a valid image.");
        return;
      }

      setImageFile(file);
      setPreview(URL.createObjectURL(file));
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      let imageUrl = form.image || selectedProduct?.image || "";

      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);

        const response = await fetch("/api/upload-image", {
          method: "POST",
          body: formData,
        });

        const imageResult = await response.json();

        if (!response.ok || !imageResult.success) {
          throw new Error("Image upload failed.");
        }

        imageUrl = imageResult.imageUrl;
      }

      if (!imageUrl) {
        throw new Error("Please select a product image.");
      }

      const productData = {
        title: form.title.trim(),
        bangla: form.bangla.trim(),
        image: imageUrl,
        price: Number(form.price),
        discount: Number(form.discount) || 0,
        sizes: form.sizes,
        color: form.color,
        description: form.description.trim(),
        info: form.info.map((item) => item.trim()).filter(Boolean),
        qna: form.qna
          .map((item) => ({
            question: item.question.trim(),
            answer: item.answer.trim(),
          }))
          .filter((item) => item.question && item.answer),
        isActive: form.isActive,
      };

      let result;

      if (modal === "edit") {
        result = await updateProduct(selectedProduct._id, productData);
      } else {
        result = await addProduct(productData);
      }

      if (!result.success) {
        throw new Error(result.message || "Something went wrong.");
      }

      await Swal.fire({
        icon: "success",
        title: modal === "edit" ? "Product Updated!" : "Product Added!",
        text:
          modal === "edit"
            ? "Product updated successfully."
            : "Product added successfully.",
        confirmButtonColor: "#00152E",
      });

      window.location.reload();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Operation Failed!",
        text: error.message || "Something went wrong.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: `You want to delete ${selectedProduct.title}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#00152E",
      reverseButtons: true,
    });

    if (!confirm.isConfirmed) return;

    setLoading(true);
    setError("");

    try {
      const result = await deleteProduct(selectedProduct._id);

      if (!result.success) {
        throw new Error(result.message || "Delete failed.");
      }

      await Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Product deleted successfully.",
        confirmButtonColor: "#00152E",
      });

      window.location.reload();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Delete Failed!",
        text: error.message || "Something went wrong.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter((product) => {
    const searchText = search.toLowerCase();

    return (
      product.title?.toLowerCase().includes(searchText) ||
      product.bangla?.toLowerCase().includes(searchText)
    );
  });

  const inputClass =
    "w-full h-11 px-4 rounded-lg border border-base-300 bg-base-100 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

  const textareaClass =
    "w-full p-4 rounded-lg border border-base-300 bg-base-100 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 resize-y";

  const selectClass =
    "w-full h-11 appearance-none px-4 pr-10 rounded-lg border border-base-300 bg-base-100 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

  const SectionHeading = ({ icon: Icon, title, description }) => (
    <div className="flex items-start gap-3 border-b border-base-200 pb-3 mb-5">
      <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
        <Icon size={18} />
      </div>

      <div>
        <h3 className="font-semibold text-base">{title}</h3>
        <p className="text-xs text-base-content/50 mt-0.5">{description}</p>
      </div>
    </div>
  );

  const FieldLabel = ({ children, required }) => (
    <label className="block text-sm font-medium mb-2">
      {children}
      {required && <span className="text-error ml-1">*</span>}
    </label>
  );

  const VariationSelect = ({ label, field, options }) => {
    const selectedValues = form[field];

    const availableOptions = [
      ...new Set([...options, ...selectedValues]),
    ].filter((item) => !selectedValues.includes(item));

    return (
      <div>
        <FieldLabel>{label}</FieldLabel>

        <div className="relative">
          <select
            value=""
            onChange={(e) => handleVariation(field, e.target.value)}
            className={selectClass}
          >
            <option value="">Select {label.toLowerCase()}</option>

            {availableOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <FiChevronDown
            size={16}
            className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-base-content/50"
          />
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          {selectedValues.length > 0 ? (
            selectedValues.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium"
              >
                {item}

                <button
                  type="button"
                  onClick={() => removeVariation(field, item)}
                  className="hover:text-error transition cursor-pointer"
                  title={`Remove ${item}`}
                >
                  <FiX size={14} />
                </button>
              </span>
            ))
          ) : (
            <p className="text-xs text-base-content/40">
              No {label.toLowerCase()} selected yet.
            </p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 font-['Anek_Bangla']">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-base-content/50 mb-1">
            <FiPackage size={14} />
            <span>Dashboard / Products</span>
          </div>

          <h2 className="text-2xl font-bold">Products</h2>

          <p className="text-sm text-base-content/50 mt-1">
            Manage your store products from here.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex cursor-pointer items-center justify-center gap-2 h-10 px-4 rounded-lg bg-primary text-primary-content text-sm font-semibold hover:opacity-90 transition"
        >
          <FiPlus size={17} />
          Add Product
        </button>
      </div>

      <div className="bg-base-100 border border-base-300 rounded-xl overflow-hidden">
        <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-base-200">
          <div>
            <h3 className="font-semibold">All Products</h3>
            <p className="text-xs text-base-content/50 mt-1">
              View and manage your products.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <FiSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40"
              size={16}
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-base-300 bg-base-100 text-sm outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-base-200/60 text-base-content/60 text-xs">
                <th className="text-left font-semibold px-5 py-4">#</th>
                <th className="text-left font-semibold px-5 py-4">Product</th>
                <th className="text-left font-semibold px-5 py-4">Price</th>
                <th className="text-left font-semibold px-5 py-4">Discount</th>
                <th className="text-left font-semibold px-5 py-4">Status</th>
                <th className="text-right font-semibold px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product, index) => (
                <tr
                  key={product._id}
                  className="border-t border-base-200 hover:bg-base-200/30 transition"
                >
                  <td className="px-5 py-4 text-base-content/50">
                    {index + 1}
                  </td>

                  <td className="px-5 py-4 min-w-[250px]">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-12 h-12 rounded-lg object-cover border border-base-300"
                      />

                      <div>
                        <p className="font-semibold line-clamp-1">
                          {product.title}
                        </p>

                        <p className="text-xs text-base-content/50 mt-1">
                          {product.bangla}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 font-semibold whitespace-nowrap">
                    ৳{product.price}
                  </td>

                  <td className="px-5 py-4">
                    <span className="px-2.5 py-1 rounded-md bg-success/10 text-success text-xs font-semibold">
                      {product.discount || 0}%
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                        product.isActive !== false
                          ? "bg-success/10 text-success"
                          : "bg-error/10 text-error"
                      }`}
                    >
                      {product.isActive !== false ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end items-center gap-1.5">
                      <button
                        onClick={() => {
                          setSelectedProduct(product);
                          setModal("view");
                        }}
                        title="View"
                        className="w-9 cursor-pointer h-9 rounded-lg flex items-center justify-center text-info hover:bg-info/10 transition"
                      >
                        <FiEye size={17} />
                      </button>

                      <button
                        onClick={() => openEditModal(product)}
                        title="Edit"
                        className="w-9 h-9 cursor-pointer rounded-lg flex items-center justify-center text-base-content/60 hover:text-primary hover:bg-primary/10 transition"
                      >
                        <FiEdit2 size={16} />
                      </button>

                      <button
                        onClick={() => {
                          setSelectedProduct(product);
                          setError("");
                          setModal("delete");
                        }}
                        title="Delete"
                        className="w-9 h-9 cursor-pointer rounded-lg flex items-center justify-center text-error hover:bg-error/10 transition"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredProducts.length === 0 && (
            <div className="py-16 text-center">
              <FiPackage
                size={35}
                className="mx-auto text-base-content/20 mb-3"
              />

              <h3 className="font-semibold">No Products Found</h3>

              <p className="text-xs text-base-content/50 mt-1">
                {search
                  ? "Try searching with another keyword."
                  : "Start by adding your first product."}
              </p>
            </div>
          )}
        </div>
      </div>

      {(modal === "add" || modal === "edit") && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="bg-base-100 w-full max-w-3xl max-h-[95vh] rounded-2xl overflow-hidden flex flex-col border border-base-300 shadow-2xl">
            <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-base-200 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  {modal === "add" ? (
                    <FiPlus size={20} />
                  ) : (
                    <FiEdit2 size={18} />
                  )}
                </div>

                <div>
                  <h2 className="text-lg font-bold">
                    {modal === "add" ? "Add New Product" : "Edit Product"}
                  </h2>

                  <p className="text-xs text-base-content/50">
                    {modal === "add"
                      ? "Add a new product to your store."
                      : "Update your product information."}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={loading}
                className="w-9 h-9 cursor-pointer rounded-lg flex items-center justify-center hover:bg-base-200 transition"
              >
                <FiX size={20} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex-1 min-h-0 flex flex-col"
            >
              <div className="overflow-y-auto p-5 sm:p-7 space-y-8">
                <section>
                  <SectionHeading
                    icon={FiPackage}
                    title="Basic Information"
                    description="Enter your product name and basic details."
                  />

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <FieldLabel required>Product Title</FieldLabel>

                      <input
                        name="title"
                        value={form.title}
                        onChange={handleInput}
                        placeholder="Enter product title"
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <FieldLabel>বাংলা নাম</FieldLabel>

                      <input
                        name="bangla"
                        value={form.bangla}
                        onChange={handleInput}
                        placeholder="পণ্যের বাংলা নাম লিখুন"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </section>

                <section>
                  <SectionHeading
                    icon={FiImage}
                    title="Product Image"
                    description="Upload a clear image of your product."
                  />

                  <div className="grid sm:grid-cols-[1fr_200px] gap-5 items-center">
                    <div>
                      <label className="flex flex-col items-center justify-center min-h-[160px] rounded-xl border-2 border-dashed border-base-300 hover:border-primary bg-base-200/30 cursor-pointer transition p-5">
                        <FiUploadCloud
                          size={30}
                          className="text-primary mb-3"
                        />

                        <p className="font-semibold text-sm">
                          Click to upload image
                        </p>

                        <p className="text-xs text-base-content/50 mt-1">
                          PNG, JPG or WEBP
                        </p>

                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImage}
                          className="hidden"
                        />
                      </label>

                      {imageFile && (
                        <p className="text-xs text-success mt-2">
                          Selected: {imageFile.name}
                        </p>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="w-full h-[160px] rounded-xl border border-base-300 bg-base-200/40 flex items-center justify-center overflow-hidden">
                        {preview ? (
                          <img
                            src={preview}
                            alt="Product Preview"
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <div className="text-center text-base-content/30">
                            <FiImage size={30} className="mx-auto mb-2" />
                            <p className="text-xs">No image selected</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </section>

                <section>
                  <SectionHeading
                    icon={FiDollarSign}
                    title="Pricing"
                    description="Set product price and discount percentage."
                  />

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <FieldLabel required>Price (৳)</FieldLabel>

                      <input
                        type="number"
                        name="price"
                        min="0"
                        value={form.price}
                        onChange={handleInput}
                        placeholder="Enter price"
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <FieldLabel>Discount (%)</FieldLabel>

                      <input
                        type="number"
                        name="discount"
                        min="0"
                        max="100"
                        value={form.discount}
                        onChange={handleInput}
                        placeholder="0"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </section>

                <section>
                  <SectionHeading
                    icon={FiTag}
                    title="Product Variations"
                    description="Select available sizes and colors from the dropdown."
                  />

                  <div className="grid sm:grid-cols-2 gap-5">
                    <VariationSelect
                      label="Available Sizes"
                      field="sizes"
                      options={SIZE_OPTIONS}
                    />

                    <VariationSelect
                      label="Available Colors"
                      field="color"
                      options={COLOR_OPTIONS}
                    />
                  </div>
                </section>

                <section>
                  <SectionHeading
                    icon={FiInfo}
                    title="Product Description"
                    description="Write a detailed description of your product."
                  />

                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleInput}
                    rows={5}
                    placeholder="Write product description..."
                    className={textareaClass}
                  />
                </section>

                <section>
                  <SectionHeading
                    icon={FiList}
                    title="Product Information"
                    description="Add features and important details one by one."
                  />

                  <div className="space-y-3">
                    {form.info.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="flex-1">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => updateInfo(index, e.target.value)}
                            placeholder={`Product information ${index + 1}`}
                            className={inputClass}
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => removeInfo(index)}
                          title="Remove information"
                          className="w-10 h-10 cursor-pointer shrink-0 rounded-lg border border-error/20 text-error hover:bg-error/10 flex items-center justify-center transition"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={addInfo}
                      className="inline-flex cursor-pointer items-center gap-2 h-10 px-4 rounded-lg border border-primary/30 text-primary text-sm font-semibold hover:bg-primary/10 transition"
                    >
                      <FiPlus size={16} />
                      Add Information
                    </button>
                  </div>
                </section>

                <section>
                  <SectionHeading
                    icon={FiHelpCircle}
                    title="Questions & Answers"
                    description="Add helpful answers to common customer questions."
                  />

                  <div className="space-y-4">
                    {form.qna.map((item, index) => (
                      <div
                        key={index}
                        className="border border-base-300 rounded-xl p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold">
                            Question {index + 1}
                          </p>

                          <button
                            type="button"
                            onClick={() => removeQuestion(index)}
                            className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-error hover:bg-error/10 px-2.5 py-1.5 rounded-lg transition"
                          >
                            <FiTrash2 size={14} />
                            Remove
                          </button>
                        </div>

                        <div>
                          <label className="block text-xs font-medium mb-2 text-base-content/60">
                            Question
                          </label>

                          <input
                            type="text"
                            value={item.question}
                            onChange={(e) =>
                              updateQna(index, "question", e.target.value)
                            }
                            placeholder="What would customers like to know?"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium mb-2 text-base-content/60">
                            Answer
                          </label>

                          <textarea
                            value={item.answer}
                            onChange={(e) =>
                              updateQna(index, "answer", e.target.value)
                            }
                            rows={3}
                            placeholder="Write a helpful answer for your customers..."
                            className={textareaClass}
                          />
                        </div>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={addQuestion}
                      className="inline-flex cursor-pointer items-center gap-2 h-10 px-4 rounded-lg border border-primary/30 text-primary text-sm font-semibold hover:bg-primary/10 transition"
                    >
                      <FiPlus size={16} />
                      Add Question
                    </button>
                  </div>
                </section>

                <section>
                  <SectionHeading
                    icon={FiToggleRight}
                    title="Product Status"
                    description="Control product visibility on your public website."
                  />

                  <label className="flex items-center justify-between gap-4 p-4 rounded-xl border border-base-300 cursor-pointer hover:bg-base-200/30 transition">
                    <div>
                      <p className="font-semibold text-sm">
                        {form.isActive ? "Active Product" : "Inactive Product"}
                      </p>

                      <p className="text-xs text-base-content/50 mt-1">
                        {form.isActive
                          ? "This product will be visible on your website."
                          : "This product will be hidden from your website."}
                      </p>
                    </div>

                    <input
                      type="checkbox"
                      checked={form.isActive}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          isActive: e.target.checked,
                        }))
                      }
                      className="toggle toggle-primary"
                    />
                  </label>
                </section>

                {modal === "edit" && (
                  <section>
                    <SectionHeading
                      icon={FiStar}
                      title="Product Statistics"
                      description="These values are managed separately."
                    />

                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-xl border border-base-300 p-3">
                        <FiMessageSquare className="text-primary mb-2" />
                        <p className="text-xs text-base-content/50">Reviews</p>
                        <p className="font-bold text-lg">
                          {selectedProduct.reviews ?? 0}
                        </p>
                      </div>

                      <div className="rounded-xl border border-base-300 p-3">
                        <FiShoppingBag className="text-primary mb-2" />
                        <p className="text-xs text-base-content/50">Sold</p>
                        <p className="font-bold text-lg">
                          {selectedProduct.sold ?? 0}
                        </p>
                      </div>

                      <div className="rounded-xl border border-base-300 p-3">
                        <FiStar className="text-primary mb-2" />
                        <p className="text-xs text-base-content/50">Ratings</p>
                        <p className="font-bold text-lg">
                          {selectedProduct.ratings ?? 0}
                        </p>
                      </div>
                    </div>
                  </section>
                )}

                {error && (
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-error/10 text-error text-sm">
                    <FiAlertCircle size={18} className="shrink-0 mt-0.5" />
                    <p>{error}</p>
                  </div>
                )}
              </div>

              <div className="px-5 sm:px-7 py-4 border-t border-base-200 flex items-center justify-between gap-3 shrink-0 bg-base-100">
                <p className="text-xs text-base-content/40 hidden sm:block">
                  * Required fields
                </p>

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={closeModal}
                    disabled={loading}
                    className="h-10 px-4 cursor-pointer rounded-lg border border-base-300 text-sm font-medium hover:bg-base-200 transition disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="h-10 cursor-pointer px-5 rounded-lg bg-primary text-primary-content text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="loading loading-spinner loading-xs" />
                    ) : (
                      <FiSave size={16} />
                    )}

                    {loading
                      ? "Please Wait..."
                      : modal === "add"
                        ? "Save Product"
                        : "Update Product"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === "view" && selectedProduct && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="bg-base-100 w-full max-w-3xl max-h-[95vh] rounded-2xl overflow-hidden flex flex-col border border-base-300 shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-base-200">
              <div>
                <h2 className="text-lg font-bold">Product Details</h2>
                <p className="text-xs text-base-content/50 mt-1">
                  Complete product information.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="w-9 h-9 cursor-pointer rounded-lg flex items-center justify-center hover:bg-base-200 transition"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-7 space-y-6">
              <div className="grid sm:grid-cols-[200px_1fr] gap-5">
                <div className="h-48 sm:h-44 rounded-xl bg-base-200/50 border border-base-300 overflow-hidden">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-primary font-semibold">
                      PRODUCT
                    </span>

                    <span
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                        selectedProduct.isActive !== false
                          ? "bg-success/10 text-success"
                          : "bg-error/10 text-error"
                      }`}
                    >
                      {selectedProduct.isActive !== false
                        ? "Active"
                        : "Inactive"}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold">{selectedProduct.title}</h3>

                  <p className="text-base-content/60 mt-1">
                    {selectedProduct.bangla}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 mt-4">
                    <span className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-bold">
                      ৳{selectedProduct.price}
                    </span>

                    <span className="px-3 py-1.5 rounded-lg bg-success/10 text-success text-xs font-semibold">
                      {selectedProduct.discount || 0}% Discount
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl border border-base-300">
                  <FiMessageSquare className="text-primary mb-2" />
                  <p className="text-xs text-base-content/50">Reviews</p>
                  <p className="text-lg font-bold">
                    {selectedProduct.reviews ?? 0}
                  </p>
                </div>

                <div className="p-3 rounded-xl border border-base-300">
                  <FiShoppingBag className="text-primary mb-2" />
                  <p className="text-xs text-base-content/50">Sold</p>
                  <p className="text-lg font-bold">
                    {selectedProduct.sold ?? 0}
                  </p>
                </div>

                <div className="p-3 rounded-xl border border-base-300">
                  <FiStar className="text-primary mb-2" />
                  <p className="text-xs text-base-content/50">Ratings</p>
                  <p className="text-lg font-bold">
                    {selectedProduct.ratings ?? 0}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="border border-base-300 rounded-xl p-4">
                  <p className="text-sm font-semibold mb-3">Available Sizes</p>

                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes?.length ? (
                      selectedProduct.sizes.map((size, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 rounded-lg bg-base-200 text-xs"
                        >
                          {size}
                        </span>
                      ))
                    ) : (
                      <p className="text-xs text-base-content/40">No sizes</p>
                    )}
                  </div>
                </div>

                <div className="border border-base-300 rounded-xl p-4">
                  <p className="text-sm font-semibold mb-3">Available Colors</p>

                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.color?.length ? (
                      selectedProduct.color.map((color, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 rounded-lg bg-base-200 text-xs"
                        >
                          {color}
                        </span>
                      ))
                    ) : (
                      <p className="text-xs text-base-content/40">No colors</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="border border-base-300 rounded-xl p-4">
                <h3 className="font-semibold mb-3">Description</h3>

                <p className="text-sm text-base-content/70 whitespace-pre-line leading-7">
                  {selectedProduct.description || "No description available."}
                </p>
              </div>

              <div className="border border-base-300 rounded-xl p-4">
                <h3 className="font-semibold mb-3">Product Information</h3>

                {selectedProduct.info?.length ? (
                  <ul className="space-y-2">
                    {selectedProduct.info.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm text-base-content/70"
                      >
                        <FiCheck className="text-success mt-1 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-base-content/40">
                    No information available.
                  </p>
                )}
              </div>

              <div className="border border-base-300 rounded-xl p-4">
                <h3 className="font-semibold mb-4">Questions & Answers</h3>

                {selectedProduct.qna?.length ? (
                  <div className="space-y-4">
                    {selectedProduct.qna.map((item, index) => (
                      <div
                        key={index}
                        className="border-b border-base-200 last:border-0 pb-3 last:pb-0"
                      >
                        <p className="text-sm font-semibold flex gap-2">
                          <FiHelpCircle className="text-primary shrink-0 mt-0.5" />
                          {item.question}
                        </p>

                        <p className="text-sm text-base-content/60 mt-2 pl-6">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-base-content/40">
                    No questions available.
                  </p>
                )}
              </div>
            </div>

            <div className="p-4 border-t border-base-200 flex justify-end gap-2 shrink-0">
              <button
                onClick={closeModal}
                className="h-10 cursor-pointer px-4 rounded-lg border border-base-300 text-sm hover:bg-base-200 transition"
              >
                Close
              </button>

              <button
                onClick={() => openEditModal(selectedProduct)}
                className="h-10 cursor-pointer px-4 rounded-lg bg-primary text-primary-content text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition"
              >
                <FiEdit2 size={15} />
                Edit Product
              </button>
            </div>
          </div>
        </div>
      )}

      {modal === "delete" && selectedProduct && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-base-100 w-full max-w-md rounded-2xl border border-base-300 shadow-2xl overflow-hidden">
            <div className="p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-error/10 text-error flex items-center justify-center mx-auto mb-4">
                <FiTrash2 size={24} />
              </div>

              <h2 className="text-xl font-bold">Delete Product?</h2>

              <p className="text-sm text-base-content/60 mt-2 leading-6">
                Are you sure you want to delete this product? This action cannot
                be undone.
              </p>

              <div className="mt-4 p-3 rounded-xl bg-base-200/60 text-left">
                <p className="font-semibold text-sm">{selectedProduct.title}</p>

                <p className="text-xs text-base-content/50 mt-1">
                  ৳{selectedProduct.price}
                </p>
              </div>

              {error && <p className="text-error text-sm mt-3">{error}</p>}
            </div>

            <div className="p-4 border-t border-base-200 flex gap-2">
              <button
                onClick={closeModal}
                disabled={loading}
                className="flex-1 cursor-pointer h-10 rounded-lg border border-base-300 text-sm font-medium hover:bg-base-200 transition"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={loading}
                className="flex-1 h-10 rounded-lg bg-error text-white text-sm font-semibold flex items-center justify-center cursor-pointer gap-2 hover:opacity-90 transition disabled:opacity-60"
              >
                {loading ? (
                  <span className="loading loading-spinner loading-xs" />
                ) : (
                  <FiTrash2 size={15} />
                )}

                {loading ? "Deleting..." : "Delete Product"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
