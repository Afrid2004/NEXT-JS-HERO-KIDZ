"use server";

import { collections, dbConnect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

// Get all blogs
export const getAllBlogs = async () => {
  try {
    const blogCollection = await dbConnect(collections.BLOGS);
    const blogs = await blogCollection
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    return blogs.map((blog) => ({
      ...blog,
      _id: blog._id.toString(),
    }));
  } catch (error) {
    console.error("Get Blogs Error:", error);
    return [];
  }
};

// Get Latest 3 Blogs
export const getLatestBlogs = async () => {
  try {
    const blogCollection = await dbConnect(collections.BLOGS);

    const [blogs, totalBlogs] = await Promise.all([
      blogCollection.find({}).sort({ createdAt: -1 }).limit(3).toArray(),

      blogCollection.countDocuments(),
    ]);

    return {
      blogs: blogs.map((blog) => ({
        ...blog,
        _id: blog._id.toString(),
      })),
      totalBlogs,
    };
  } catch (error) {
    console.error("Get Latest Blogs Error:", error);

    return {
      blogs: [],
      totalBlogs: 0,
    };
  }
};

// Get blog by slug
export const getBlogBySlug = async (slug) => {
  try {
    const blogCollection = await dbConnect(collections.BLOGS);

    const blog = await blogCollection.findOne({
      slug,
      isPublished: true,
    });

    if (!blog) {
      return null;
    }

    return {
      ...blog,
      _id: blog._id.toString(),
    };
  } catch (error) {
    console.error("Get Blog By Slug Error:", error);
    return null;
  }
};

// Add new blog
export const addBlog = async (blogData) => {
  try {
    const blogCollection = await dbConnect(collections.BLOGS);

    const existingBlog = await blogCollection.findOne({
      slug: blogData.slug,
    });

    if (existingBlog) {
      return {
        success: false,
        message: "This slug already exists.",
      };
    }

    const currentDate = new Date();

    const newBlog = {
      title: blogData.title,
      slug: blogData.slug,
      thumbnail: blogData.thumbnail || "",
      description: blogData.description || "",
      content: blogData.content || "",
      category: blogData.category || "",
      seoTitle: blogData.seoTitle || "",
      seoDescription: blogData.seoDescription || "",
      isPublished: blogData.isPublished === true,
      createdAt: currentDate,
      updatedAt: currentDate,
    };

    const result = await blogCollection.insertOne(newBlog);

    return {
      success: Boolean(result.insertedId),
      message: "Blog added successfully.",
    };
  } catch (error) {
    console.error("Add Blog Error:", error);

    return {
      success: false,
      message: "Failed to add blog.",
    };
  }
};

// Update blog
export const updateBlog = async (id, blogData) => {
  try {
    if (!ObjectId.isValid(id)) {
      return {
        success: false,
        message: "Invalid blog ID.",
      };
    }

    const blogCollection = await dbConnect(collections.BLOGS);

    const existingBlog = await blogCollection.findOne({
      slug: blogData.slug,
      _id: { $ne: new ObjectId(id) },
    });

    if (existingBlog) {
      return {
        success: false,
        message: "This slug already exists.",
      };
    }

    const updatedBlog = {
      title: blogData.title,
      slug: blogData.slug,
      thumbnail: blogData.thumbnail || "",
      description: blogData.description || "",
      content: blogData.content || "",
      category: blogData.category || "",
      seoTitle: blogData.seoTitle || "",
      seoDescription: blogData.seoDescription || "",
      isPublished: blogData.isPublished === true,
      updatedAt: new Date(),
    };

    const result = await blogCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updatedBlog },
    );

    return {
      success: result.modifiedCount > 0 || result.matchedCount > 0,
      message: "Blog updated successfully.",
    };
  } catch (error) {
    console.error("Update Blog Error:", error);

    return {
      success: false,
      message: "Failed to update blog.",
    };
  }
};

// Delete blog
export const deleteBlog = async (id) => {
  try {
    if (!ObjectId.isValid(id)) {
      return {
        success: false,
        message: "Invalid blog ID.",
      };
    }

    const blogCollection = await dbConnect(collections.BLOGS);

    const result = await blogCollection.deleteOne({
      _id: new ObjectId(id),
    });

    return {
      success: result.deletedCount > 0,
      message: result.deletedCount
        ? "Blog deleted successfully."
        : "Blog not found.",
    };
  } catch (error) {
    console.error("Delete Blog Error:", error);

    return {
      success: false,
      message: "Failed to delete blog.",
    };
  }
};

// Update publish status
export const updateBlogStatus = async (id, isPublished) => {
  try {
    if (!ObjectId.isValid(id)) {
      return {
        success: false,
        message: "Invalid blog ID.",
      };
    }

    const blogCollection = await dbConnect(collections.BLOGS);

    const result = await blogCollection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          isPublished: isPublished === true,
          updatedAt: new Date(),
        },
      },
    );

    return {
      success: result.modifiedCount > 0 || result.matchedCount > 0,
      message: "Blog status updated successfully.",
    };
  } catch (error) {
    console.error("Update Blog Status Error:", error);

    return {
      success: false,
      message: "Failed to update blog status.",
    };
  }
};
