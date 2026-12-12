"use client";
import React from "react";
import Logo from "./Logo";
import NavLink from "./NavLink";
import Link from "next/link";
import { MdLogin } from "react-icons/md";
import { AiOutlineShoppingCart } from "react-icons/ai";
import AuthButton from "../Auth/AuthButton";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const menuLinks = (
    <>
      <li>
        <NavLink href="/">Home</NavLink>
      </li>
      <li>
        <NavLink href="/products">Products</NavLink>
      </li>
      <li>
        <NavLink href="/orders">Orders</NavLink>
      </li>
      <li>
        <NavLink href="/blog">Blog</NavLink>
      </li>
      <li>
        <NavLink href="/contact"> Contact</NavLink>
      </li>
    </>
  );
  const pathname = usePathname();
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
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                {menuLinks}
              </ul>
            </div>
            {/* logo  */}
            <Logo></Logo>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{menuLinks}</ul>
          </div>
          <div className="navbar-end">
            <div className="flex items-center gap-2">
              <Link href="/cart">
                <button className="btn btn-primary btn-sm md:btn-md">
                  <AiOutlineShoppingCart size={22} />
                </button>
              </Link>

              <AuthButton></AuthButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
