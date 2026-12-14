import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FiHeart,
  FiBookOpen,
  FiStar,
  FiArrowRight,
  FiTarget,
  FiEye,
} from "react-icons/fi";

export const metadata = {
  title: "About Us",
  description:
    "Discover Hero Kidz, our story, mission and vision. We believe in making childhood more joyful through creative and educational toys.",
  openGraph: {
    title: "About Hero Kidz | Our Story",
    description:
      "Get to know Hero Kidz and discover our passion for play, creativity and childhood learning.",
    images: [
      {
        url: "https://i.ibb.co.com/sJz8XSzG/2.png",
        width: 1200,
        height: 630,
        alt: "About Hero Kidz",
      },
    ],
  },
};

const beliefs = [
  {
    icon: FiHeart,
    title: "Made for Little Smiles",
    description:
      "We believe every child deserves joyful moments, happy experiences and plenty of reasons to smile.",
  },
  {
    icon: FiBookOpen,
    title: "Learning Through Play",
    description:
      "Play is a wonderful way to explore new ideas, build creativity and discover the world around us.",
  },
  {
    icon: FiStar,
    title: "Quality Comes First",
    description:
      "We value thoughtful product choices that make playtime enjoyable and meaningful for families.",
  },
];

const AboutPage = () => {
  return (
    <main className="bg-white text-secondary">
      {/* Hero Section */}
      <section className="container py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-wider text-[#62b716]">
              About Hero Kidz
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[58px]">
              Making Childhood
              <span className="text-[#62b716]"> More Joyful.</span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-8 text-gray-500 sm:text-base">
              Every child deserves a childhood full of fun, imagination and
              discovery. At Hero Kidz, we bring together toys and educational
              products that make everyday moments more special.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#62b716] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#519b12]"
            >
              Explore Products
              <FiArrowRight size={17} />
            </Link>
          </div>

          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-[#f3f8ed]">
              <Image
                src="/assets/about-hero.png"
                alt="Hero Kidz toys and products"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-[#f8faf6] py-16 sm:py-20 lg:py-24">
        <div className="container">
          <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-white">
              <Image
                src="/assets/about-story.png"
                alt="Creative toys and learning materials"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#62b716]">
                Who We Are
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                A Little Place for
                <span className="text-[#62b716]"> Big Dreams.</span>
              </h2>

              <p className="mt-6 text-sm leading-8 text-gray-500 sm:text-base">
                Hero Kidz is a place where parents can discover toys,
                educational materials and creative products for their little
                ones.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500 sm:text-base">
                We believe playing is an important part of growing up. It helps
                children explore their interests, express their imagination and
                learn new things. That's why we want to make discovering the
                right products easier and more enjoyable for families.
              </p>

              <p className="mt-4 text-sm font-semibold leading-8 text-secondary sm:text-base">
                Our goal is simple — bring more fun, creativity and happiness
                into every child's everyday life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container py-16 sm:py-20 lg:py-24">
        <div className="mb-10 text-center sm:mb-12">
          <p className="text-sm font-bold uppercase tracking-wider text-[#62b716]">
            Our Purpose
          </p>

          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            What Drives <span className="text-[#62b716]">Us</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
            Everything we do is guided by our passion for making childhood more
            enjoyable and meaningful.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-[#f8faf6] p-7 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#62b716]">
              <FiTarget size={24} />
            </div>

            <h3 className="mt-6 text-2xl font-bold">
              Our <span className="text-[#62b716]">Mission</span>
            </h3>

            <p className="mt-4 text-sm leading-8 text-gray-500 sm:text-base">
              Our mission is to bring creative, enjoyable and educational
              products to families. We want to make playtime more exciting and
              encourage children to learn through exploration, imagination and
              play.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-[#f8faf6] p-7 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#62b716]">
              <FiEye size={24} />
            </div>

            <h3 className="mt-6 text-2xl font-bold">
              Our <span className="text-[#62b716]">Vision</span>
            </h3>

            <p className="mt-4 text-sm leading-8 text-gray-500 sm:text-base">
              Our vision is to become a trusted destination for families looking
              for meaningful children's products and to make it easier for every
              child to enjoy opportunities for creativity and discovery.
            </p>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="bg-[#f8faf6] py-16 sm:py-20 lg:py-24">
        <div className="container">
          <div className="mb-10 text-center sm:mb-12">
            <p className="text-sm font-bold uppercase tracking-wider text-[#62b716]">
              What We Believe
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              The Little Things That
              <span className="text-[#62b716]"> Matter.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
              Our beliefs shape the products we bring together and the
              experience we want families to enjoy.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {beliefs.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl bg-white p-7 transition duration-300 hover:-translate-y-1"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f0f8e9] text-[#62b716]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container py-16 text-center sm:py-20 lg:py-24">
        <p className="text-sm font-bold uppercase tracking-wider text-[#62b716]">
          Let's Make Memories
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
          Make Every Little Moment
          <span className="text-[#62b716]"> Special.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
          Discover fun, creative and meaningful products for your little ones
          with Hero Kidz.
        </p>

        <Link
          href="/products"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#62b716] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#519b12]"
        >
          Shop Now
          <FiArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
};

export default AboutPage;
