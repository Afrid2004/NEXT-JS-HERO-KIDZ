import React from "react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiArrowRight,
  FiMessageCircle,
  FiHeart,
} from "react-icons/fi";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Hero Kidz. Contact us for product inquiries, shopping assistance and support.",
  openGraph: {
    title: "Contact Hero Kidz",
    description:
      "We would love to hear from you. Get in touch with the Hero Kidz team.",
    images: [
      {
        url: "https://i.ibb.co.com/sJz8XSzG/2.png",
        width: 1200,
        height: 630,
        alt: "Contact Hero Kidz",
      },
    ],
  },
};

const contactInfo = [
  {
    icon: FiMail,
    title: "Email Us",
    value: "info@herokidz.com",
    description: "Send us your questions anytime.",
    href: "mailto:info@herokidz.com",
  },
  {
    icon: FiPhone,
    title: "Call Us",
    value: "+880 1234567890",
    description: "We're happy to assist you.",
    href: "tel:+8801234567890",
  },
  {
    icon: FiMapPin,
    title: "Our Location",
    value: "Gulshan, Dhaka, Bangladesh",
    description: "Find us in the heart of Dhaka.",
    href: "https://www.google.com/maps/search/?api=1&query=Gulshan%2C+Dhaka%2C+Bangladesh",
  },
];

const ContactPage = () => {
  return (
    <main className="bg-white text-secondary">
      {/* Hero Section */}
      <section className="bg-[#f8faf6]">
        <div className="container py-14 text-center sm:py-20 lg:py-24">
          <p className="text-sm font-bold uppercase tracking-wider text-[#62b716]">
            Get In Touch
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            We'd Love to <span className="text-[#62b716]">Hear From You.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-500 sm:text-base">
            Have a question about our products or need a little help? Our team
            is here to make your Hero Kidz experience easier and more enjoyable.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="container py-14 sm:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {contactInfo.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={item.href}
                target={item.title === "Our Location" ? "_blank" : undefined}
                rel={item.title === "Our Location" ? "noreferrer" : undefined}
                className="rounded-xl border border-gray-100 p-6 transition duration-300 hover:border-[#62b716]/40 hover:bg-[#f8faf6]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f0f8e9] text-[#62b716]">
                  <Icon size={22} />
                </div>

                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>

                <p className="mt-2 break-words text-sm font-semibold text-[#62b716]">
                  {item.value}
                </p>

                <p className="mt-2 text-sm text-gray-500">{item.description}</p>
              </a>
            );
          })}
        </div>
      </section>

      {/* Contact Support Section */}
      <section className="bg-[#f8faf6] py-16 sm:py-20">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Left Content */}
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#62b716]">
                We're Always Happy to Help
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                Need a Little
                <span className="text-[#62b716]"> Help?</span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-8 text-gray-500 sm:text-base">
                Choosing the right toy, tracking an order, or simply asking a
                question? We're here to make your shopping experience easy and
                enjoyable. Get in touch with us through any of the options.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#62b716]">
                    <FiMessageCircle size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold">Product Assistance</h3>
                    <p className="mt-1 text-sm leading-7 text-gray-500">
                      Need help choosing the perfect toy? We're happy to guide
                      you.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#62b716]">
                    <FiClock size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold">Order Support</h3>
                    <p className="mt-1 text-sm leading-7 text-gray-500">
                      Have questions about your order? Contact us for
                      assistance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#62b716]">
                    <FiHeart size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold">Your Feedback Matters</h3>
                    <p className="mt-1 text-sm leading-7 text-gray-500">
                      We always appreciate your thoughts and suggestions.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Card */}
            <div className="rounded-2xl border border-gray-100 bg-white p-7 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#f0f8e9] text-[#62b716]">
                <FiMail size={26} />
              </div>

              <h3 className="mt-6 text-2xl font-extrabold">Let's Talk!</h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Have something on your mind? Choose your preferred way to
                contact us. Our team will be happy to assist you.
              </p>

              <div className="mt-8 space-y-5">
                <a
                  href="mailto:info@herokidz.com"
                  className="flex items-center justify-between gap-3 border-b border-gray-100 pb-5 transition hover:text-[#62b716]"
                >
                  <div className="flex items-center gap-3">
                    <FiMail size={20} className="text-[#62b716]" />
                    <span className="text-sm font-semibold">Email Support</span>
                  </div>
                  <FiArrowRight size={18} />
                </a>

                <a
                  href="tel:+8801234567890"
                  className="flex items-center justify-between gap-3 border-b border-gray-100 pb-5 transition hover:text-[#62b716]"
                >
                  <div className="flex items-center gap-3">
                    <FiPhone size={20} className="text-[#62b716]" />
                    <span className="text-sm font-semibold">Phone Support</span>
                  </div>
                  <FiArrowRight size={18} />
                </a>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Gulshan%2C+Dhaka%2C+Bangladesh"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 transition hover:text-[#62b716]"
                >
                  <div className="flex items-center gap-3">
                    <FiMapPin size={20} className="text-[#62b716]" />
                    <span className="text-sm font-semibold">
                      Visit Our Location
                    </span>
                  </div>
                  <FiArrowRight size={18} />
                </a>
              </div>

              <div className="mt-8 rounded-xl bg-[#f8faf6] p-5">
                <p className="text-sm font-semibold text-[#62b716]">
                  Here for Every Little Question!
                </p>

                <p className="mt-2 text-sm leading-7 text-gray-500">
                  Your happiness matters to us. We're always glad to hear from
                  you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="container py-16 sm:py-20">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wider text-[#62b716]">
            Find Us
          </p>

          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Visit Our <span className="text-[#62b716]">Location.</span>
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
            Explore our location in Gulshan, Dhaka.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-100">
          <iframe
            title="Hero Kidz Location - Gulshan Dhaka"
            src="https://www.google.com/maps?q=Gulshan%2C%20Dhaka%2C%20Bangladesh&output=embed"
            width="100%"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block w-full"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <FiMapPin className="shrink-0 text-[#62b716]" size={18} />
            Gulshan, Dhaka, Bangladesh
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Gulshan%2C+Dhaka%2C+Bangladesh"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#62b716] transition hover:text-[#519b12]"
          >
            Open in Google Maps
            <FiArrowRight size={16} />
          </a>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
