"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FiChevronDown } from "react-icons/fi";

const questions = [
  {
    id: 1,
    question: "Why should I choose Hero Kidz?",
    answer:
      "Hero Kidz makes shopping for children simple and enjoyable. We bring together carefully selected products that make childhood more fun, creative and memorable.",
  },
  {
    id: 2,
    question: "Are your products safe for children?",
    answer:
      "We focus on providing quality products suitable for children. We encourage parents to check product descriptions and recommended age ranges before purchasing.",
  },
  {
    id: 3,
    question: "How can I place an order?",
    answer:
      "Simply explore our products, choose your favorite items, add them to your cart and complete the checkout process. Shopping with Hero Kidz is easy and convenient.",
  },
  {
    id: 4,
    question: "How long does delivery take?",
    answer:
      "Delivery time depends on your location and the selected delivery service. You can find the available delivery information during the ordering process.",
  },
  {
    id: 5,
    question: "Can I get help with my order?",
    answer:
      "Absolutely! If you have questions about a product or your order, feel free to contact our support team. We will be happy to assist you.",
  },
];

const WhyChoose = () => {
  const [activeQuestion, setActiveQuestion] = useState(1);

  const handleToggle = (id) => {
    setActiveQuestion((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-12 sm:py-14 lg:py-20">
      <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-2 lg:gap-16">
        {/* Image */}
        <div className="relative h-[300px] overflow-hidden rounded-2xl bg-[#f2f9ec] sm:h-[420px] lg:sticky lg:top-24 lg:h-[630px]">
          <Image
            src="/assets/why-choose.png"
            alt="A happy child enjoying playtime"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Questions */}
        <div>
          <div className="mb-7">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#62b716]">
              The Hero Kidz Difference
            </p>

            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-secondary sm:text-3xl lg:text-[38px]">
              Why Choose <span className="text-[#62b716]">Hero Kidz?</span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-gray-500 sm:text-base">
              Everything you need to make shopping for your little ones easier,
              happier and more convenient.
            </p>
          </div>

          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {questions.map((item) => {
              const isOpen = activeQuestion === item.id;

              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                  >
                    <span
                      className={`text-sm font-semibold transition-colors duration-200 sm:text-base ${
                        isOpen
                          ? "text-[#62b716]"
                          : "text-secondary hover:text-[#62b716]"
                      }`}
                    >
                      {item.question}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "bg-[#62b716] text-white"
                          : "bg-[#f2f9ec] text-[#62b716]"
                      }`}
                    >
                      <FiChevronDown
                        size={19}
                        className={`transition-transform duration-300 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-lg pb-4 pr-8 text-sm leading-7 text-gray-500">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
