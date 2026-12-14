"use client";

import { useState } from "react";
import Sidebar from "./components/sidebar";
import Header from "./components/Header";

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-base-200">
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main Area */}
      <div className="flex w-full flex-col">
        {/* Header */}
        <Header setSidebarOpen={setSidebarOpen} />

        {/* Scrollable Page Content */}
        <main className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full lg:pl-64">{children}</div>
        </main>
      </div>
    </div>
  );
}
