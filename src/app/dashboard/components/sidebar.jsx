"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  FiGrid,
  FiPackage,
  FiShoppingCart,
  FiFileText,
  FiUsers,
  FiX,
  FiHome,
} from "react-icons/fi";
import React from "react";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const pathname = usePathname();

  const menuItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: FiGrid,
    },
    {
      name: "Products",
      href: "/dashboard/products",
      icon: FiPackage,
    },
    {
      name: "Orders",
      href: "/dashboard/orders",
      icon: FiShoppingCart,
    },
    {
      name: "Blogs",
      href: "/dashboard/blogs",
      icon: FiFileText,
    },
    {
      name: "Users",
      href: "/dashboard/users",
      icon: FiUsers,
    },
  ];

  const isActive = (href) => {
    if (href === "/dashboard") {
      return pathname === href;
    }

    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 flex h-screen w-64 flex-col border-r border-base-300 bg-base-100 transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-base-300 px-5">
          <Link
            href="/dashboard"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-2"
          >
            <Image
              src={"/assets/logo.png"}
              width={50}
              height={50}
              unoptimized
              alt="hero-kidz-logo"
            />

            <span className="text-lg font-bold text-base-content">
              Hero <span className="text-primary">Kidz</span>
            </span>
          </Link>

          {/* Mobile Close Button */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="btn btn-ghost btn-square btn-sm lg:hidden"
            aria-label="Close sidebar"
          >
            <FiX size={21} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-5">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-base-content/40">
            Main Menu
          </p>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-content"
                      : "text-base-content/70 hover:bg-base-200 hover:text-base-content"
                  }`}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-base-300 p-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-base-content/70 transition hover:bg-base-200 hover:text-base-content"
          >
            <FiHome size={19} />
            Visit Website
          </Link>

          <p className="mt-3 text-center text-xs text-base-content/40">
            Hero Kidz Admin Panel
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
