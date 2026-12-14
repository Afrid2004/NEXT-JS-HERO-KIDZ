"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import {
  FaEye,
  FaEyeSlash,
  FaUserShield,
  FaUserCog,
  FaUser,
} from "react-icons/fa";
import { FiMail, FiLock, FiArrowRight, FiCheckCircle } from "react-icons/fi";
import GoogleButton from "./GoogleButton";

const LoginForm = () => {
  const params = useSearchParams();
  const callback = params.get("callbackUrl") || "/";
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [err, setErr] = useState("");

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  // Fast Login Accounts
  const demoAccounts = [
    {
      title: "Admin",
      email: "admin@herokidz.com",
      password: "12345678",
      icon: FaUserCog,
    },
    {
      title: "Super Admin",
      email: "superadmin@herokidz.com",
      password: "12345678",
      icon: FaUserShield,
    },
    {
      title: "User",
      email: "user@herokidz.com",
      password: "12345678",
      icon: FaUser,
    },
  ];

  const handleDemoLogin = (account) => {
    setUser({
      email: account.email,
      password: account.password,
    });
    setErr("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    const { email, password } = user;

    if (!email.trim() || !password.trim()) {
      setErr("All Fields are required");
      return;
    }

    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email: user.email,
        password: user.password,
        redirect: false,
        callbackUrl: params.get("callbackUrl") || "/",
      });

      if (res?.error) {
        setErr("Invalid email or password");
        return;
      }

      router.push(callback);
    } catch (error) {
      setErr("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-md">
        <div className="overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-xl">
          {/* Top Header */}
          <div className="px-6 pt-8 sm:px-8">
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[2px] text-primary">
                Welcome Back
              </p>

              <h2 className="mt-2 text-3xl font-extrabold text-secondary">
                Login to your account
              </h2>

              <p className="mt-2 text-sm text-base-content/60">
                Enter your details to access your account.
              </p>
            </div>

            {/* Compact Fast Login */}
            <div className="rounded-xl border border-base-300 bg-base-200/40 p-2.5">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-wider text-base-content/60">
                  Quick Demo Login
                </p>

                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-bold text-primary">
                  DEMO
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {demoAccounts.map((account) => {
                  const Icon = account.icon;
                  const isSelected = user.email === account.email;

                  return (
                    <button
                      key={account.email}
                      type="button"
                      onClick={() => handleDemoLogin(account)}
                      className={`flex items-center justify-center gap-1.5 rounded-lg border px-1.5 py-2 transition duration-200 ${
                        isSelected
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-base-300 bg-base-100 text-base-content/70 hover:border-primary/50 hover:text-primary"
                      }`}
                    >
                      <Icon size={13} />

                      <span className="text-[10px] font-bold sm:text-xs">
                        {account.title}
                      </span>

                      {isSelected && (
                        <FiCheckCircle size={12} className="shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Login Form */}
          <form
            onSubmit={handleSubmit}
            className="px-6 pb-6 pt-5 sm:px-8 sm:pb-8"
          >
            {err && (
              <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-center text-sm text-red-500">
                {err}
              </div>
            )}

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-secondary">
                Email Address
              </label>

              <div className="relative flex items-center">
                <FiMail
                  size={18}
                  className="pointer-events-none absolute left-4 z-10 shrink-0 text-base-content/40"
                />

                <input
                  type="email"
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="input input-bordered h-12 w-full rounded-xl pl-11 pr-4 text-sm outline-none focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold text-secondary">
                Password
              </label>

              <div className="relative flex items-center">
                <FiLock
                  size={18}
                  className="pointer-events-none absolute left-4 z-10 shrink-0 text-base-content/40"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={user.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="input input-bordered h-12 w-full rounded-xl pl-11 pr-12 text-sm outline-none focus:border-primary focus:outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 z-10 text-base-content/50 transition hover:text-primary"
                >
                  {showPassword ? (
                    <FaEyeSlash size={17} />
                  ) : (
                    <FaEye size={17} />
                  )}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary mt-7 h-12 min-h-12 w-full rounded-xl text-sm font-bold shadow-sm transition hover:shadow-md"
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Logging in...
                </>
              ) : (
                <>
                  Login to Account
                  <FiArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="px-6 sm:px-8">
            <div className="divider my-0 text-xs text-base-content/40">
              OR CONTINUE WITH
            </div>
          </div>

          {/* Google Login */}
          <div className="px-6 pt-5 sm:px-8">
            <GoogleButton />
          </div>

          {/* Register */}
          <div className="px-6 pb-7 pt-6 text-center sm:px-8">
            <p className="text-sm text-base-content/60">
              Don't have an account?
              <Link
                href={`/register?callbackUrl=${callback}`}
                className="ml-2 font-bold text-primary transition hover:underline"
              >
                Register Now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
