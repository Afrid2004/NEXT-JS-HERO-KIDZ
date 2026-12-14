"use client";

import { FiArrowDown } from "react-icons/fi";

const ScrollToBlogs = () => {
  const handleScroll = () => {
    const section = document.getElementById("all-blogs");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <button
      onClick={handleScroll}
      className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#62b716] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#519c10] hover:shadow-lg hover:shadow-[#62b716]/20"
    >
      Explore Articles
      <FiArrowDown size={17} />
    </button>
  );
};

export default ScrollToBlogs;
