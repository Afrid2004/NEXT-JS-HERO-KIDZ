import React from "react";
import Image from "next/image";

const specialFeatures = [
  {
    id: 1,
    title: "Carefully Selected Toys",
    description:
      "Discover thoughtfully selected toys that bring quality, fun and happiness to every little one.",
    image: "/assets/special-toys.png",
  },
  {
    id: 2,
    title: "Learn Through Play",
    description:
      "Make learning exciting with creative toys that encourage curiosity and imagination.",
    image: "/assets/learning-toys.png",
  },
  {
    id: 3,
    title: "Perfect for Gifting",
    description:
      "Find lovely gifts for birthdays, celebrations and all the little special moments.",
    image: "/assets/gift-toys.png",
  },
  {
    id: 4,
    title: "Play & Discover",
    description:
      "Explore new experiences and make every playtime full of fun and discovery.",
    image: "/assets/play-discover.png",
  },
];

const WhatMakesUsSpecial = () => {
  return (
    <section className="py-12 sm:py-14 lg:py-16">
      {/* Section Heading */}
      <div className="mb-8 text-center sm:mb-10">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#62b716]">
          The Little Things That Matter
        </p>

        <h2 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl lg:text-[38px]">
          What Makes Us <span className="text-[#62b716]">Special?</span>
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
          More than toys, we bring little moments of joy, creativity and
          discovery to every childhood.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {specialFeatures.map((feature) => (
          <div
            key={feature.id}
            className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#62b716]/40 hover:shadow-lg"
          >
            {/* Image */}
            <div className="relative aspect-[5/4] overflow-hidden bg-[#f2f9ec]">
              <Image
                src={feature.image}
                alt={feature.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="text-base font-bold text-secondary transition-colors duration-200 group-hover:text-[#62b716]">
                {feature.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhatMakesUsSpecial;
