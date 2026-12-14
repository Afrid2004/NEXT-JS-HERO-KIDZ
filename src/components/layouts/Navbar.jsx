"use client";

import React, { useEffect, useState } from "react";
import Logo from "./Logo";
import NavLink from "./NavLink";
import Link from "next/link";
import { AiOutlineShoppingCart, AiOutlineUser } from "react-icons/ai";
import {
  FiChevronDown,
  FiMenu,
  FiPackage,
  FiLogOut,
  FiGrid,
} from "react-icons/fi";
import AuthButton from "../Auth/AuthButton";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { getCartByUserId } from "@/actions/server/Cart";

const Navbar = () => {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const [cartItems, setCartItems] = useState([]);

  const menuLinks = (
    <>
      <li>
        <NavLink href="/">Home</NavLink>
      </li>
      <li>
        <NavLink href="/products">Products</NavLink>
      </li>
      <li>
        <NavLink href="/blog">Blog</NavLink>
      </li>
      <li>
        <NavLink href="/about-us">About Us</NavLink>
      </li>
      <li>
        <NavLink href="/contact">Contact</NavLink>
      </li>
    </>
  );

  // Fetch Cart Items
  useEffect(() => {
    if (status !== "authenticated") {
      setCartItems([]);
      return;
    }

    const fetchCart = async () => {
      try {
        const data = await getCartByUserId();
        setCartItems(data || []);
      } catch (error) {
        console.error("Cart Fetch Error:", error);
      }
    };

    fetchCart();

    window.addEventListener("cart-updated", fetchCart);
    window.addEventListener("focus", fetchCart);

    return () => {
      window.removeEventListener("cart-updated", fetchCart);
      window.removeEventListener("focus", fetchCart);
    };
  }, [status]);

  const totalCartItems = cartItems.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0,
  );

  if (pathname.startsWith("/dashboard")) {
    return <></>;
  }

  return (
    <div className="border-b border-gray-200">
      <div className="py-2 container">
        <div className="navbar bg-base-100">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden cursor-pointer"
              >
                <FiMenu size={22} />
              </div>

              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow"
              >
                {menuLinks}
              </ul>
            </div>

            <Logo />
          </div>

          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{menuLinks}</ul>
          </div>

          <div className="navbar-end">
            <div className="flex items-center gap-2">
              {/* Cart Button */}
              {status === "authenticated" && (
                <Link
                  href="/cart"
                  className="btn btn-ghost btn-circle relative cursor-pointer"
                >
                  <AiOutlineShoppingCart size={24} />

                  {totalCartItems > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#62b716] px-1 text-[10px] font-bold text-white">
                      {totalCartItems}
                    </span>
                  )}
                </Link>
              )}

              {/* User Profile Dropdown */}
              {status === "authenticated" ? (
                <div className="dropdown dropdown-end">
                  <button
                    tabIndex={0}
                    className="flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 bg-white py-1 pl-1 pr-2 transition hover:bg-gray-50"
                  >
                    <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#62b716]/10">
                      {session?.user?.image ? (
                        <img
                          src={session.user.image}
                          alt={session.user.name || "User"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <AiOutlineUser size={21} className="text-[#62b716]" />
                      )}
                    </div>

                    <span className="hidden max-w-[100px] truncate text-sm font-semibold text-gray-700 sm:block">
                      {session?.user?.name?.split(" ")[0] || "Account"}
                    </span>

                    <FiChevronDown size={15} className="text-gray-500" />
                  </button>

                  <div
                    tabIndex={0}
                    className="dropdown-content z-[100] mt-3 w-64 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl"
                  >
                    {/* User Information */}
                    <div className="border-b border-gray-100 bg-[#f5faef] p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
                          {session?.user?.image ? (
                            <img
                              src={session.user.image}
                              alt={session.user.name || "User"}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <AiOutlineUser
                              size={23}
                              className="text-[#62b716]"
                            />
                          )}
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-bold text-gray-800">
                            {session?.user?.name || "User"}
                          </h3>

                          <p className="truncate text-xs text-gray-500">
                            {session?.user?.email}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* My Orders */}
                    <ul className="menu w-full gap-1 p-2">
                      <li>
                        <Link
                          href="/orders"
                          className="flex items-center gap-3 rounded-lg py-3 text-sm"
                        >
                          <FiPackage size={17} />
                          My Orders
                        </Link>
                      </li>

                      {(session?.user?.role === "admin" ||
                        session?.user?.role === "superadmin") && (
                        <li>
                          <Link
                            href="/dashboard"
                            className="flex items-center gap-3 rounded-lg py-3 text-sm"
                          >
                            <FiGrid size={17} />
                            Dashboard
                          </Link>
                        </li>
                      )}
                    </ul>

                    {/* Logout */}
                    <div className="border-t border-gray-100 p-2">
                      <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                      >
                        <FiLogOut size={17} />
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <AuthButton />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
