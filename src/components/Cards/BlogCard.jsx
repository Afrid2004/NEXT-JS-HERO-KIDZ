import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiCalendar, FiClock } from "react-icons/fi";
import { anekBangla } from "@/app/layout";

const BlogCard = ({ blog }) => {
  const formattedDate = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  const readingTime = Math.max(
    1,
    Math.ceil(
      (blog.content || "").replace(/<[^>]*>/g, "").split(/\s+/).length / 200,
    ),
  );

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-3.5 transition-all duration-300 hover:border-[#62b716]/40 hover:shadow-[0_8px_25px_rgba(0,0,0,0.05)] sm:p-4 ${anekBangla.className}`}
    >
      {/* Thumbnail */}
      <Link
        href={`/blog/${blog.slug}`}
        className="relative mb-5 block aspect-[1.45/1] overflow-hidden rounded-xl bg-gray-50"
      >
        {blog.thumbnail ? (
          <Image
            src={blog.thumbnail}
            alt={blog.title || "Blog thumbnail"}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#62b716]">
            <span className="text-5xl">📖</span>
          </div>
        )}

        {/* Category */}
        {blog.category && (
          <span className="absolute left-3 top-3 rounded-lg border border-gray-100 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#4d9413] shadow-sm">
            {blog.category}
          </span>
        )}

        {/* Read Icon */}
        <span className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-[#62b716] text-white opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <FiArrowUpRight size={20} />
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col px-1">
        {/* Meta Information */}
        <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-gray-400">
          {formattedDate && (
            <span className="flex items-center gap-2">
              <FiCalendar className="text-[#62b716]" size={14} />
              {formattedDate}
            </span>
          )}

          <span className="flex items-center gap-2">
            <FiClock className="text-[#62b716]" size={14} />
            {readingTime} min read
          </span>
        </div>

        {/* Title */}
        <Link href={`/blog/${blog.slug}`}>
          <h2 className="mb-3 line-clamp-2 text-xl font-bold leading-snug text-[#172315] transition-colors duration-300 group-hover:text-[#62b716] sm:text-2xl">
            {blog.title}
          </h2>
        </Link>

        {/* Description */}
        <p className="mb-5 line-clamp-3 text-sm leading-7 text-gray-500">
          {blog.description}
        </p>

        {/* Read More */}
        <div className="mt-auto border-t border-gray-100 pt-4">
          <Link
            href={`/blog/${blog.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#26351f] transition-all duration-300 hover:gap-3 hover:text-[#62b716]"
          >
            Read Article
            <FiArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
