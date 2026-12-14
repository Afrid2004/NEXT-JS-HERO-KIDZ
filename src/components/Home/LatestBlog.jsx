import React from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { getLatestBlogs } from "@/actions/server/Blog";
import BlogCard from "@/components/Cards/BlogCard";

const LatestBlog = async () => {
  const { blogs, totalBlogs } = await getLatestBlogs();

  return (
    <section className="py-12 sm:py-14 lg:py-16">
      <div className="mb-8 text-center sm:mb-10">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#62b716]">
          Our Latest Articles
        </p>

        <h2 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl lg:text-[38px]">
          Latest <span className="text-[#62b716]">Blogs</span>
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
          Explore helpful tips, ideas and insights for your little ones.
        </p>
      </div>

      {blogs.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>

          {totalBlogs > 3 && (
            <div className="mt-9 flex justify-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg bg-[#62b716] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#519b12]"
              >
                View All Blogs
                <FiArrowRight size={17} />
              </Link>
            </div>
          )}
        </>
      ) : (
        <p className="py-10 text-center text-sm text-gray-500">
          No blogs available at the moment.
        </p>
      )}
    </section>
  );
};

export default LatestBlog;
