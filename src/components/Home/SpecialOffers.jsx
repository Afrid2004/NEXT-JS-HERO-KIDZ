import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight, FiTag } from "react-icons/fi";

const SpecialOffers = () => {
  return (
    <section className="py-10 md:py-14">
      <div className="relative overflow-hidden rounded-2xl bg-[#f2f9ec]">
        <div className="grid grid-cols-1 items-center gap-8 px-6 py-10 md:grid-cols-2 md:px-12 md:py-12">
          {/* Content */}
          <div className="order-2 space-y-5 md:order-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#62b716]">
              <FiTag />
              Special Offers
            </div>

            <h2 className="text-3xl font-bold leading-tight text-secondary md:text-4xl lg:text-5xl">
              Make Learning Fun,
              <span className="block text-[#62b716]">Save More!</span>
            </h2>

            <p className="max-w-lg text-base leading-7 text-gray-600">
              Discover amazing toys and educational products for your little
              ones. Enjoy exciting discounts on selected products and make every
              moment more special.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-[#62b716] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#519c10]"
              >
                Explore Offers
                <FiArrowRight size={18} />
              </Link>

              <span className="text-sm font-medium text-gray-500">
                Limited time offers
              </span>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 flex justify-center md:order-2">
            <div className="relative h-64 w-full max-w-md md:h-80">
              <Image
                src="/assets/special-offers.png"
                alt="Special offers on kids educational toys"
                fill
                sizes="(max-width: 768px) 100vw, 70vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
