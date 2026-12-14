import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiCalendar, FiClock, FiBookOpen } from "react-icons/fi";
import { getBlogBySlug } from "@/actions/server/Blog";
import { anekBangla } from "@/app/layout";
import Image from "next/image";

// Dynamic SEO Metadata
export async function generateMetadata({ params }) {
  const { slug } = await params;

  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found | Hero Kidz",
    };
  }

  return {
    title: blog.seoTitle || `${blog.title} | Hero Kidz`,
    description:
      blog.seoDescription ||
      blog.description ||
      "Explore helpful parenting tips, educational ideas, and child development guides from Hero Kidz.",
    openGraph: {
      title: blog.seoTitle || blog.title,
      description: blog.seoDescription || blog.description,
      images: blog.thumbnail ? [blog.thumbnail] : [],
      type: "article",
    },
  };
}

// Get Blog Details
const BlogDetailsPage = async ({ params }) => {
  const { slug } = await params;

  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  // Format Date
  const formattedDate = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  // Calculate Reading Time
  const plainText = (blog.content || "").replace(/<[^>]*>/g, "");
  const wordCount = plainText.trim().split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <main className={`min-h-screen bg-white pb-20 ${anekBangla.className}`}>
      {/* Blog Header */}
      <section className="bg-[#f5faef] px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center justify-between">
            {/* Category */}
            {blog.category && (
              <div className="mb-5">
                <span className="inline-flex items-center rounded-full border border-[#62b716]/20 bg-white px-4 py-2 text-sm font-semibold text-[#519c10]">
                  {blog.category}
                </span>
              </div>
            )}
            <Link
              href="/blog"
              className="mb-8 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-600 transition-colors hover:text-[#62b716]"
            >
              <FiArrowLeft size={17} />
              Back to Blog
            </Link>
          </div>

          {/* Title */}
          <h1 className="max-w-4xl text-3xl font-bold leading-[1.3] tracking-tight text-[#172315] sm:text-4xl md:text-5xl">
            {blog.title}
          </h1>

          {/* Description */}
          {blog.description && (
            <p className="mt-5 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
              {blog.description}
            </p>
          )}

          {/* Meta Information */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-gray-500">
            {formattedDate && (
              <span className="flex items-center gap-2">
                <FiCalendar className="shrink-0 text-[#62b716]" size={16} />
                {formattedDate}
              </span>
            )}

            <span className="flex items-center gap-2">
              <FiClock className="shrink-0 text-[#62b716]" size={16} />
              {readingTime} min read
            </span>

            <span className="flex items-center gap-2">
              <FiBookOpen className="shrink-0 text-[#62b716]" size={16} />
              Hero Kidz Blog
            </span>
          </div>
        </div>
      </section>

      {/* Blog Article */}
      <section className="px-4 pt-10 sm:pt-14">
        <div className="mx-auto max-w-5xl">
          {/* Featured Image */}
          {blog.thumbnail && (
            <div className="relative mb-10 aspect-[1200/550] w-full overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">
              <Image
                src={blog.thumbnail}
                alt={blog.title || "Blog thumbnail"}
                fill
                unoptimized
                className="object-cover w-full"
              />
            </div>
          )}

          {/* Rich Text Content */}
          <article
            className="blog-details-content"
            dangerouslySetInnerHTML={{
              __html: blog.content || "",
            }}
          />

          {/* Bottom Navigation */}
          <div className="mt-14 border-t border-gray-200 pt-8">
            <Link
              href="/blog"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#62b716] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#519c10]"
            >
              <FiArrowLeft size={17} />
              Back to All Articles
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default BlogDetailsPage;
