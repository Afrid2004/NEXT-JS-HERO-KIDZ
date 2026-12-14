"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  FiPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiX,
  FiImage,
  FiLoader,
  FiEye,
  FiFileText,
  FiCheckCircle,
  FiClock,
  FiUploadCloud,
  FiSave,
  FiGlobe,
  FiTag,
} from "react-icons/fi";

import Swal from "sweetalert2";

import BlogEditor from "./BlogEditor";

import {
  getAllBlogs,
  addBlog,
  updateBlog,
  deleteBlog,
  updateBlogStatus,
} from "@/actions/server/Blog";

const emptyBlog = {
  title: "",
  slug: "",
  thumbnail: "",
  description: "",
  content: "",
  category: "",
  seoTitle: "",
  seoDescription: "",
  isPublished: false,
};

const blogCategories = [
  "Education",
  "Parenting",
  "Child Development",
  "Learning Activities",
  "Health & Safety",
  "Toys & Games",
  "Tips & Guides",
  "News & Updates",
];

export default function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState(emptyBlog);

  const [thumbnailUploading, setThumbnailUploading] = useState(false);
  const [slugEdited, setSlugEdited] = useState(false);

  // Get all blogs
  const loadBlogs = async () => {
    setLoading(true);

    const result = await getAllBlogs();

    setBlogs(result || []);
    setLoading(false);
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  // Generate slug
  const generateSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  // Form input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "title" && !slugEdited ? { slug: generateSlug(value) } : {}),
    }));
  };

  // Open add modal
  const handleAddBlog = () => {
    setEditingId(null);
    setFormData(emptyBlog);
    setSlugEdited(false);
    setIsModalOpen(true);
  };

  // Open edit modal
  const handleEditBlog = (blog) => {
    setEditingId(blog._id);

    setFormData({
      title: blog.title || "",
      slug: blog.slug || "",
      thumbnail: blog.thumbnail || "",
      description: blog.description || "",
      content: blog.content || "",
      category: blog.category || "",
      seoTitle: blog.seoTitle || "",
      seoDescription: blog.seoDescription || "",
      isPublished: blog.isPublished === true,
    });

    setSlugEdited(true);
    setIsModalOpen(true);
  };

  // Upload image to ImgBB
  const handleThumbnailUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      Swal.fire("Invalid Image", "Please select an image.", "error");
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      Swal.fire("File Too Large", "Image must be below 10 MB.", "error");
      e.target.value = "";
      return;
    }

    setThumbnailUploading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/upload-image", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Image upload failed.");
      }

      setFormData((prev) => ({
        ...prev,
        thumbnail: result.imageUrl,
      }));

      Swal.fire({
        icon: "success",
        title: "Image Uploaded",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire("Upload Failed", error.message, "error");
    } finally {
      setThumbnailUploading(false);
      e.target.value = "";
    }
  };

  // Save blog
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      Swal.fire("Required", "Please enter blog title.", "warning");
      return;
    }

    if (!formData.slug.trim()) {
      Swal.fire("Required", "Please enter blog slug.", "warning");
      return;
    }

    if (!formData.content.trim()) {
      Swal.fire("Required", "Please write blog content.", "warning");
      return;
    }

    setSaving(true);

    try {
      let result;

      if (editingId) {
        result = await updateBlog(editingId, formData);
      } else {
        result = await addBlog(formData);
      }

      if (!result.success) {
        Swal.fire("Failed", result.message || "Something went wrong.", "error");
        return;
      }

      setIsModalOpen(false);
      setFormData(emptyBlog);
      setEditingId(null);

      await loadBlogs();

      Swal.fire({
        icon: "success",
        title: editingId ? "Blog Updated" : "Blog Added",
        text: result.message,
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Something went wrong.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Delete blog
  const handleDeleteBlog = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete Blog?",
      text: "This blog will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    });

    if (!confirm.isConfirmed) return;

    const result = await deleteBlog(id);

    if (result.success) {
      setBlogs((prev) => prev.filter((blog) => blog._id !== id));

      Swal.fire({
        icon: "success",
        title: "Deleted",
        text: "Blog deleted successfully.",
        timer: 1200,
        showConfirmButton: false,
      });
    } else {
      Swal.fire("Failed", result.message, "error");
    }
  };

  // Publish / Unpublish
  const handleStatusChange = async (blog) => {
    const newStatus = !blog.isPublished;

    const result = await updateBlogStatus(blog._id, newStatus);

    if (result.success) {
      setBlogs((prev) =>
        prev.map((item) =>
          item._id === blog._id ? { ...item, isPublished: newStatus } : item,
        ),
      );
    } else {
      Swal.fire("Failed", result.message, "error");
    }
  };

  // Filter blogs
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title?.toLowerCase().includes(search.toLowerCase()) ||
      blog.slug?.toLowerCase().includes(search.toLowerCase()) ||
      blog.category?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "published" && blog.isPublished) ||
      (filter === "draft" && !blog.isPublished);

    return matchesSearch && matchesFilter;
  });

  const publishedCount = blogs.filter((blog) => blog.isPublished).length;
  const draftCount = blogs.length - publishedCount;

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-base-content">
            Blog Management
          </h1>

          <p className="mt-1 text-sm text-base-content/60">
            Create, manage and publish your blogs.
          </p>
        </div>

        <button
          onClick={handleAddBlog}
          className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-content transition hover:opacity-90"
        >
          <FiPlus size={18} />
          Add New Blog
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-base-300 bg-base-100 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-base-content/60">Total Blogs</p>
              <h2 className="mt-2 text-2xl font-bold">{blogs.length}</h2>
            </div>

            <div className="rounded-lg bg-primary/10 p-3 text-primary">
              <FiFileText size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-base-300 bg-base-100 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-base-content/60">Published</p>
              <h2 className="mt-2 text-2xl font-bold">{publishedCount}</h2>
            </div>

            <div className="rounded-lg bg-success/10 p-3 text-success">
              <FiCheckCircle size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-base-300 bg-base-100 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-base-content/60">Drafts</p>
              <h2 className="mt-2 text-2xl font-bold">{draftCount}</h2>
            </div>

            <div className="rounded-lg bg-warning/10 p-3 text-warning">
              <FiClock size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Blog List */}
      <div className="overflow-hidden rounded-xl border border-base-300 bg-base-100">
        {/* Search and Filter */}
        <div className="flex flex-col justify-between gap-3 border-b border-base-300 p-4 md:flex-row md:items-center">
          <div className="relative w-full md:max-w-sm">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search blogs..."
              className="h-11 w-full rounded-lg border border-base-300 bg-base-100 pl-10 pr-4 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="flex items-center gap-2">
            {["all", "published", "draft"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold capitalize transition ${
                  filter === item
                    ? "bg-primary text-primary-content"
                    : "bg-base-200 text-base-content/70 hover:bg-base-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-base-200/60 text-xs uppercase text-base-content/60">
              <tr>
                <th className="px-5 py-4">Blog</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-base-300">
              {loading ? (
                <tr>
                  <td colSpan="5" className="py-16 text-center">
                    <FiLoader className="mx-auto animate-spin text-2xl text-primary" />
                    <p className="mt-3 text-sm text-base-content/60">
                      Loading blogs...
                    </p>
                  </td>
                </tr>
              ) : filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-16 text-center">
                    <FiFileText className="mx-auto text-3xl text-base-content/30" />
                    <p className="mt-3 font-medium">No blogs found</p>
                    <p className="mt-1 text-xs text-base-content/50">
                      Create your first blog to get started.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredBlogs.map((blog) => (
                  <tr
                    key={blog._id}
                    className="transition hover:bg-base-200/30"
                  >
                    <td className="min-w-[260px] px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-base-200">
                          {blog.thumbnail ? (
                            <Image
                              src={blog.thumbnail}
                              alt={blog.title}
                              fill
                              unoptimized
                              className="object-cover"
                              sizes="80px"
                            />
                          ) : (
                            <FiImage className="absolute inset-0 m-auto text-xl text-base-content/30" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="line-clamp-2 font-semibold text-base-content">
                            {blog.title}
                          </p>

                          <p className="mt-1 truncate text-xs text-base-content/50">
                            /{blog.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-base-200 px-2.5 py-1.5 text-xs">
                        <FiTag size={12} />
                        {blog.category || "Uncategorized"}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-xs text-base-content/60">
                      {blog.createdAt
                        ? new Date(blog.createdAt).toLocaleDateString()
                        : "—"}
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => handleStatusChange(blog)}
                        className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold ${
                          blog.isPublished
                            ? "bg-success/10 text-success"
                            : "bg-warning/10 text-warning"
                        }`}
                      >
                        {blog.isPublished ? "Published" : "Draft"}
                      </button>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleEditBlog(blog)}
                          title="Edit Blog"
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-base-300 text-base-content/70 transition hover:border-primary hover:text-primary"
                        >
                          <FiEdit2 size={15} />
                        </button>

                        <button
                          onClick={() => handleDeleteBlog(blog._id)}
                          title="Delete Blog"
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-base-300 text-error transition hover:bg-error/10"
                        >
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-base-300 px-5 py-3">
          <p className="text-xs text-base-content/50">
            Showing {filteredBlogs.length} of {blogs.length} blogs
          </p>
        </div>
      </div>

      {/* Add / Edit Blog Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-2 backdrop-blur-[2px] sm:p-4">
          <div className="flex max-h-[96dvh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-base-300 bg-base-100 shadow-xl sm:max-h-[92dvh]">
            <div className="flex shrink-0 items-center justify-between border-b border-base-300 bg-base-100 px-4 py-3 sm:px-5 sm:py-4">
              <div className="min-w-0">
                <h2 className="text-base font-bold sm:text-lg">
                  {editingId ? "Edit Blog" : "Create New Blog"}
                </h2>

                <p className="mt-1 text-xs text-base-content/50">
                  Write and manage your blog content.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-base-content/60 transition hover:bg-base-200 hover:text-base-content"
              >
                <FiX size={20} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex min-h-0 flex-1 flex-col overflow-hidden"
            >
              <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-3 sm:space-y-6 sm:p-5">
                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Blog Title <span className="text-error">*</span>
                    </label>

                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Enter blog title..."
                      className="h-11 w-full rounded-lg border border-base-300 bg-base-100 px-4 text-sm outline-none focus:border-primary sm:h-12"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Blog Slug <span className="text-error">*</span>
                    </label>

                    <div className="flex items-center overflow-hidden rounded-lg border border-base-300 focus-within:border-primary">
                      <span className="bg-base-200 px-3 py-3 text-sm text-base-content/50">
                        /
                      </span>

                      <input
                        type="text"
                        name="slug"
                        value={formData.slug}
                        onChange={(e) => {
                          setSlugEdited(true);

                          setFormData((prev) => ({
                            ...prev,
                            slug: generateSlug(e.target.value),
                          }));
                        }}
                        placeholder="blog-url-slug"
                        className="h-11 min-w-0 w-full bg-base-100 px-3 text-sm outline-none"
                        required
                      />
                    </div>

                    <p className="mt-1 text-xs text-base-content/50">
                      Automatically generated from title. You can edit it.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Category
                      </label>

                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="h-11 w-full cursor-pointer rounded-lg border border-base-300 bg-base-100 px-4 text-sm outline-none focus:border-primary"
                      >
                        <option value="">Select a category</option>

                        {blogCategories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Blog Status
                      </label>

                      <select
                        value={formData.isPublished ? "published" : "draft"}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            isPublished: e.target.value === "published",
                          }))
                        }
                        className="h-11 w-full cursor-pointer rounded-lg border border-base-300 bg-base-100 px-4 text-sm outline-none focus:border-primary"
                      >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Short Description
                    </label>

                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Write a short blog description..."
                      className="w-full resize-none rounded-lg border border-base-300 bg-base-100 p-4 text-sm outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Featured Image / Thumbnail
                  </label>

                  <div className="rounded-xl border border-dashed border-base-300 p-3 sm:p-4">
                    {formData.thumbnail ? (
                      <div className="space-y-3">
                        <div className="relative w-full overflow-hidden rounded-lg bg-base-200 sm:h-100">
                          <Image
                            src={formData.thumbnail}
                            alt="Blog thumbnail"
                            fill
                            className="object-cover h-full"
                            sizes="100vw"
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs text-success">
                            <FiCheckCircle className="mr-1 inline" />
                            Image uploaded successfully
                          </p>

                          <div className="flex items-center gap-2">
                            <label
                              htmlFor="blog-thumbnail"
                              className="cursor-pointer rounded-lg border border-base-300 px-3 py-2 text-xs font-semibold hover:bg-base-200"
                            >
                              Change Image
                            </label>

                            <button
                              type="button"
                              onClick={() =>
                                setFormData((prev) => ({
                                  ...prev,
                                  thumbnail: "",
                                }))
                              }
                              className="cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold text-error hover:bg-error/10"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <label
                        htmlFor="blog-thumbnail"
                        className="flex cursor-pointer flex-col items-center justify-center py-6 text-center sm:py-8"
                      >
                        {thumbnailUploading ? (
                          <FiLoader className="animate-spin text-3xl text-primary" />
                        ) : (
                          <FiUploadCloud className="text-3xl text-base-content/40" />
                        )}

                        <p className="mt-3 text-sm font-semibold">
                          {thumbnailUploading
                            ? "Uploading image..."
                            : "Click to upload thumbnail"}
                        </p>

                        <p className="mt-1 text-xs text-base-content/50">
                          JPG, PNG, WEBP (Maximum 10 MB)
                        </p>
                      </label>
                    )}

                    <input
                      type="file"
                      id="blog-thumbnail"
                      accept="image/*"
                      className="hidden"
                      disabled={thumbnailUploading}
                      onChange={handleThumbnailUpload}
                    />
                  </div>
                </div>

                <div className="min-w-0 w-full">
                  <div className="mb-3">
                    <label className="block text-sm font-semibold">
                      Blog Content <span className="text-error">*</span>
                    </label>

                    <p className="mt-1 text-xs text-base-content/50">
                      Write your complete blog using the rich text editor.
                    </p>
                  </div>

                  <BlogEditor
                    content={formData.content}
                    onChange={(value) =>
                      setFormData((prev) => ({
                        ...prev,
                        content: value,
                      }))
                    }
                  />
                </div>

                <div className="overflow-hidden rounded-xl border border-base-300">
                  <div className="flex items-center gap-2 border-b border-base-300 bg-base-200/50 px-4 py-3">
                    <FiGlobe className="shrink-0 text-primary" />

                    <div>
                      <h3 className="text-sm font-semibold">SEO Settings</h3>

                      <p className="text-xs text-base-content/50">
                        Optional search engine optimization settings.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 p-3 sm:p-4">
                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        SEO Title
                        <span className="ml-2 text-xs font-normal text-base-content/40">
                          Optional
                        </span>
                      </label>

                      <input
                        type="text"
                        name="seoTitle"
                        value={formData.seoTitle}
                        onChange={handleChange}
                        placeholder="Enter SEO title..."
                        maxLength={70}
                        className="h-11 w-full rounded-lg border border-base-300 bg-base-100 px-4 text-sm outline-none focus:border-primary"
                      />

                      <p className="mt-1 text-right text-xs text-base-content/40">
                        {formData.seoTitle.length}/70
                      </p>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        SEO Description
                        <span className="ml-2 text-xs font-normal text-base-content/40">
                          Optional
                        </span>
                      </label>

                      <textarea
                        name="seoDescription"
                        value={formData.seoDescription}
                        onChange={handleChange}
                        rows={3}
                        maxLength={170}
                        placeholder="Write SEO meta description..."
                        className="w-full resize-none rounded-lg border border-base-300 bg-base-100 p-4 text-sm outline-none focus:border-primary"
                      />

                      <p className="mt-1 text-right text-xs text-base-content/40">
                        {formData.seoDescription.length}/170
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 flex-col-reverse justify-between gap-2 border-t border-base-300 bg-base-100 px-3 py-3 sm:flex-row sm:items-center sm:px-5 sm:py-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-full cursor-pointer rounded-lg border border-base-300 px-5 py-2.5 text-sm font-semibold transition hover:bg-base-200 sm:w-auto"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || thumbnailUploading}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-content transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  {saving ? <FiLoader className="animate-spin" /> : <FiSave />}

                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Blog"
                      : "Save Blog"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
