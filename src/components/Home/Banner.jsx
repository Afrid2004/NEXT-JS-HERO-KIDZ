import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  MdOutlineExplore,
  MdOutlineLocalOffer,
  MdOutlineVerified,
} from "react-icons/md";

const Banner = () => {
  return (
    <section className="w-full py-4 sm:py-6 lg:py-10">
      <div className="relative isolate overflow-hidden rounded-2xl bg-[#f2f9ec] sm:rounded-3xl">
        {/* Decorations */}
        <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-[#62b716]/10 sm:h-72 sm:w-72" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-48 w-48 rounded-full bg-[#62b716]/10" />

        <div className="grid grid-cols-2 items-center gap-2 px-3 py-7 min-[480px]:gap-4 min-[480px]:px-5 sm:gap-6 sm:px-8 sm:py-10 md:gap-8 md:px-10 lg:gap-10 lg:px-14 lg:py-14">
          {/* Left Content */}
          <div className="min-w-0">
            <div className="mb-3 inline-flex max-w-full items-center gap-1 rounded-full bg-white px-2 py-1.5 text-[9px] font-semibold text-[#62b716] min-[480px]:gap-2 min-[480px]:px-3 min-[480px]:text-xs sm:mb-5 sm:py-2 sm:text-sm">
              <MdOutlineLocalOffer className="shrink-0" />
              <span>Special Offers</span>
            </div>

            <h1 className="text-xl font-extrabold leading-tight tracking-tight text-secondary min-[400px]:text-2xl min-[480px]:text-3xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl">
              Give Your Child a{" "}
              <span className="text-[#62b716]">Bright Future.</span>
            </h1>

            <p className="mt-2 text-[10px] leading-4 text-gray-600 min-[480px]:mt-3 min-[480px]:text-xs min-[480px]:leading-5 sm:mt-4 sm:text-sm sm:leading-6 lg:text-base">
              Discover amazing toys that inspire creativity, encourage learning,
              and bring endless smiles to your little ones.
            </p>

            {/* Discount */}
            <div className="mt-3 flex items-center gap-2 sm:mt-5 sm:gap-3">
              <span className="text-3xl font-extrabold leading-none text-[#62b716] min-[480px]:text-4xl sm:text-5xl lg:text-6xl">
                15%
              </span>

              <div className="min-w-0">
                <p className="text-xs font-bold text-secondary min-[480px]:text-sm sm:text-base">
                  Discount
                </p>
                <p className="text-[9px] text-gray-500 min-[480px]:text-[10px] sm:text-xs">
                  On selected toys
                </p>
              </div>
            </div>

            {/* Button */}
            <div className="mt-4 sm:mt-6">
              <Link
                href="/products"
                className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border-0 bg-[#62b716] px-2.5 text-[10px] font-semibold text-white transition-colors hover:bg-[#519b12] min-[480px]:h-10 min-[480px]:px-4 min-[480px]:text-xs sm:h-12 sm:gap-2 sm:px-6 sm:text-sm lg:text-base"
              >
                <MdOutlineExplore className="shrink-0 text-base sm:text-xl" />
                Explore Products
              </Link>

              <div className="mt-3 flex items-center gap-1 text-[9px] font-medium text-gray-600 min-[480px]:text-[10px] sm:text-xs lg:text-sm">
                <MdOutlineVerified
                  className="shrink-0 text-[#62b716]"
                  size={16}
                />
                <span>Quality Toys for Every Child</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex min-w-0 items-center justify-center">
            <div className="w-full">
              <Image
                src="/assets/kids-banner.png"
                width={900}
                height={700}
                alt="Colorful collection of children's toys"
                priority
                unoptimized
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 45vw, 42vw"
                className="h-auto w-full object-contain rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
