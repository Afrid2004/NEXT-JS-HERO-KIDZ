import ProductCardSkeleton from "@/components/Skeletons/ProductCardSkeleton";
import React, { Suspense } from "react";
import AllProducts from "./AllProducts";
import { FiShoppingBag, FiPackage, FiHeart } from "react-icons/fi";

export const metadata = {
  title: "All Products",
  description:
    "Browse Hero Kidz's complete collection of educational toys, Montessori materials, STEM kits, learning boards, puzzles, science toys, and creative educational products.",

  openGraph: {
    title: "Educational Toys Collection | Hero Kidz",
    description:
      "Find high-quality educational toys designed to improve creativity, logical thinking, motor skills, and early childhood learning.",
    images: [
      {
        url: "https://i.ibb.co.com/sJz8XSzG/2.png",
        width: 1200,
        height: 630,
        alt: "Hero Kidz Products",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    images: ["https://i.ibb.co.com/sJz8XSzG/2.png"],
  },
};

const ProductsPage = () => {
  return (
    <main className="min-h-screen bg-white">
      {/* Products Hero */}
      <section className="border-b border-gray-100 bg-[#f7fbf3]">
        <div className="container py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#62b716]/20 bg-white px-4 py-2 text-xs font-semibold text-[#62b716]">
              <FiShoppingBag size={15} />
              Explore Our Collection
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl lg:text-5xl">
              Discover Something
              <span className="block mt-2 text-[#62b716]">
                Special for Your Kids
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              Explore our collection of fun, creative and educational products.
              Find the perfect toys to make every little moment more meaningful.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-gray-600">
              <div className="flex items-center gap-2">
                <FiPackage className="text-[#62b716]" size={18} />
                Quality Products
              </div>

              <div className="flex items-center gap-2">
                <FiHeart className="text-[#62b716]" size={18} />
                Made for Little Ones
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Products */}
      <section className="container py-10 sm:py-12 lg:py-16">
        <Suspense fallback={<ProductCardSkeleton />}>
          <AllProducts />
        </Suspense>
      </section>
    </main>
  );
};

export default ProductsPage;
