"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  FiMenu,
  FiBell,
  FiChevronDown,
  FiLogOut,
  FiUser,
  FiSearch,
} from "react-icons/fi";

const Header = ({ setSidebarOpen }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const pathname = usePathname();

  const currentPage =
    pathname === "/dashboard"
      ? "Dashboard"
      : pathname.split("/").filter(Boolean).pop();

  const pageTitle = currentPage.charAt(0).toUpperCase() + currentPage.slice(1);

  return (
    <header className="relative z-30 h-16 shrink-0 border-b border-base-300 bg-base-100">
      <div className="flex items-center justify-between gap-3 px-4 sm:px-6 h-16">
        {/* Left Side */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="btn btn-ghost btn-square lg:hidden"
            aria-label="Open sidebar"
          >
            <FiMenu size={22} />
          </button>

          {/* Page Title */}
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-semibold truncate">
              {pageTitle}
            </h1>

            <p className="hidden sm:block text-xs text-base-content/50">
              Dashboard / {pageTitle}
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Search - Desktop */}
          <div className="hidden md:flex items-center gap-2 bg-base-200 rounded-lg px-3 py-2">
            <FiSearch className="text-base-content/50" size={17} />

            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-sm w-32 lg:w-44"
            />
          </div>

          {/* Notification */}
          <button
            className="btn btn-ghost btn-circle relative"
            aria-label="Notifications"
          >
            <FiBell size={20} />

            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-error"></span>
          </button>

          {/* Admin Profile */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-base-200 transition"
            >
              <div className="w-9 h-9 rounded-full bg-primary text-primary-content flex items-center justify-center font-semibold">
                A
              </div>

              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium">Admin</p>
                <p className="text-xs text-base-content/50">Administrator</p>
              </div>

              <FiChevronDown
                size={16}
                className="hidden sm:block text-base-content/50"
              />
            </button>

            {/* Profile Dropdown */}
            {profileOpen && (
              <>
                <button
                  className="fixed inset-0 z-40 cursor-default"
                  onClick={() => setProfileOpen(false)}
                  aria-label="Close dropdown"
                />

                <div className="absolute right-0 top-14 z-50 w-48 bg-base-100 border border-base-300 rounded-xl shadow-lg p-2">
                  <Link
                    href="/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-base-200 text-sm"
                  >
                    <FiUser size={17} />
                    Admin Profile
                  </Link>

                  <div className="border-t border-base-300 my-1"></div>

                  <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-base-200 text-error w-full text-sm"
                  >
                    <FiLogOut size={17} />
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
