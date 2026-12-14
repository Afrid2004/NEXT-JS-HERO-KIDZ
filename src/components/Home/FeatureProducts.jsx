import React, { Suspense } from "react";
import Link from "next/link";
import ProductCardSkeleton from "../Skeletons/ProductCardSkeleton";
import Products from "./Products";
import { MdArrowForward } from "react-icons/md";

const FeatureProducts = () => {
  return (
    <section className="py-10 sm:py-12 lg:py-16">
      {/* Section Header */}
      <div className="mb-7 flex flex-col gap-5 sm:mb-9 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl lg:text-[38px]">
            Discover Our{" "}
            <span className="text-[#62b716]">Featured Products</span>
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500 sm:text-base">
            Find the perfect toys and essentials to make every childhood moment
            more special.
          </p>
        </div>

        <Link
          href="/products"
          className="group inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-lg bg-[#62b716] px-5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#519b12] hover:shadow-md"
        >
          Explore All Products
          <MdArrowForward
            size={19}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* Product Grid */}
      <Suspense fallback={<ProductCardSkeleton />}>
        <Products />
      </Suspense>
    </section>
  );
};

export default FeatureProducts;
