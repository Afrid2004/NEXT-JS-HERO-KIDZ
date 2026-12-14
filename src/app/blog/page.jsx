import React from "react";
import Link from "next/link";
import { getAllBlogs } from "@/actions/server/Blog";
import BlogCard from "@/components/Cards/BlogCard";
import {
  FiBookOpen,
  FiArrowDown,
  FiHeart,
  FiBook,
  FiUsers,
} from "react-icons/fi";
import ScrollToBlogs from "@/components/Buttons/ScrollToBlogs";

const BlogPage = async () => {
  const blogs = await getAllBlogs();

  const publishedBlogs = blogs.filter((blog) => blog.isPublished === true);

  return (
    <main className="font-anek-bangla">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#f5faef]">
        <div className="container relative z-10 mx-auto px-4 py-20 text-center sm:py-24 lg:py-28">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#62b716]/20 bg-white px-5 py-2 text-sm font-semibold text-[#4b9410]">
            <FiBookOpen size={16} />
            <span>Hero Kidz Blog</span>
          </div>

          {/* Heading */}
          <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight text-[#1b2b16] sm:text-5xl lg:text-6xl">
            Inspiring Every Step
            <span className="block text-[#62b716]">
              of Your Child's Journey
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            Explore helpful parenting tips, educational ideas, child development
            guides, and expert insights to support your child's learning,
            growth, and happiness.
          </p>

          {/* Button */}
          <ScrollToBlogs />

          {/* Highlights */}
          <div className="mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-4 border-t border-[#62b716]/15 pt-8">
            <div className="flex flex-col items-center gap-2">
              <FiBook className="text-2xl text-[#62b716]" />
              <span className="text-xs font-medium text-gray-600 sm:text-sm">
                Educational Ideas
              </span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <FiHeart className="text-2xl text-[#62b716]" />
              <span className="text-xs font-medium text-gray-600 sm:text-sm">
                Child Care Tips
              </span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <FiUsers className="text-2xl text-[#62b716]" />
              <span className="text-xs font-medium text-gray-600 sm:text-sm">
                Parenting Guides
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* All Blogs Section */}
      <section id="all-blogs" className="bg-[#F7F5EE] py-16 sm:py-20">
        <div className="container mx-auto px-4">
          {/* Section Heading */}
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="mb-3 inline-block text-sm font-semibold text-[#62b716]">
                Latest Articles
              </span>

              <h2 className="text-3xl font-bold text-[#1b2b16] sm:text-4xl">
                Explore Our Blog
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
                Discover helpful insights and ideas for your child's brighter
                future.
              </p>
            </div>

            <div className="w-fit rounded-full bg-[#f2f9eb] px-5 py-2 text-sm font-semibold text-[#4b9410]">
              {publishedBlogs.length} Articles
            </div>
          </div>

          {/* Blog Grid */}
          {publishedBlogs.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {publishedBlogs.map((blog) => (
                <BlogCard key={blog._id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#62b716]/30 bg-[#f8fbf5] px-5 py-20 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#62b716]/10">
                <FiBookOpen className="text-3xl text-[#62b716]" />
              </div>

              <h3 className="text-2xl font-bold text-[#1b2b16]">
                No Articles Available Yet
              </h3>

              <p className="mt-3 text-sm text-gray-500">
                We're working on helpful new articles. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default BlogPage;
