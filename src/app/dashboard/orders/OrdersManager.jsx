"use client";

import { useState } from "react";
import {
  FiPackage,
  FiSearch,
  FiShoppingBag,
  FiMail,
  FiClock,
  FiTruck,
  FiRefreshCw,
  FiCheckCircle,
  FiXCircle,
  FiFilter,
  FiChevronDown,
} from "react-icons/fi";

import { updateOrderStatus } from "@/actions/server/Order";
import Swal from "sweetalert2";

const ORDER_STATUSES = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const STATUS_STYLES = {
  pending: "bg-warning/10 text-warning",
  processing: "bg-info/10 text-info",
  shipped: "bg-primary/10 text-primary",
  delivered: "bg-success/10 text-success",
  cancelled: "bg-error/10 text-error",
};

const STATUS_ICONS = {
  pending: FiClock,
  processing: FiRefreshCw,
  shipped: FiTruck,
  delivered: FiCheckCircle,
  cancelled: FiXCircle,
};

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatStatus = (status) => {
  if (!status) return "Pending";

  return status.charAt(0).toUpperCase() + status.slice(1);
};

const getTotalItems = (items) => {
  let total = 0;

  items?.forEach((item) => {
    total += Number(item.quantity) || 0;
  });

  return total;
};

const getCustomerImage = (order) => {
  return (
    order.userImage ||
    order.profileImage ||
    order.photoURL ||
    order.avatar ||
    order.user?.image ||
    order.user?.photoURL ||
    ""
  );
};

const getInitials = (name) => {
  if (!name) return "GU";

  const words = name.trim().split(/\s+/);

  if (words.length > 1) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  return name.slice(0, 2).toUpperCase();
};

export default function OrdersManager({ initialOrders }) {
  const [orders, setOrders] = useState(initialOrders || []);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loadingId, setLoadingId] = useState("");

  // Confirm and update order status
  const handleStatusChange = async (orderId, newStatus) => {
    const order = orders.find((item) => item._id === orderId);

    if (!order || (order.status || "pending") === newStatus) return;

    const currentStatus = order.status || "pending";

    const confirmation = await Swal.fire({
      title: "Update Order Status?",
      text: `Change status from ${formatStatus(currentStatus)} to ${formatStatus(newStatus)}?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Update",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#00152E",
      cancelButtonColor: "#6B7280",
      reverseButtons: true,
      focusCancel: true,
    });

    if (!confirmation.isConfirmed) return;

    setLoadingId(orderId);

    try {
      const result = await updateOrderStatus(orderId, newStatus);

      if (!result.success) {
        throw new Error(result.message || "Failed to update status.");
      }

      const updatedAt = new Date().toISOString();

      setOrders((prevOrders) =>
        prevOrders.map((item) => {
          if (item._id === orderId) {
            return {
              ...item,
              status: newStatus,
              updatedAt,
            };
          }

          return item;
        }),
      );

      Swal.fire({
        icon: "success",
        title: "Status Updated!",
        text: `Order status changed to ${formatStatus(newStatus)}.`,
        confirmButtonColor: "#00152E",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed!",
        text: error.message || "Something went wrong.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setLoadingId("");
    }
  };

  // Search and filter orders
  const filteredOrders = orders.filter((order) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      order.trackingId?.toLowerCase().includes(searchText) ||
      order.username?.toLowerCase().includes(searchText) ||
      order.email?.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "all" || (order.status || "pending") === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Count orders by status
  const statusCounts = {
    pending: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
  };

  orders.forEach((order) => {
    const status = order.status || "pending";

    if (statusCounts[status] !== undefined) {
      statusCounts[status]++;
    }
  });

  return (
    <div className="space-y-6 font-['Anek_Bangla']">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-base-content/50 mb-1">
            <FiPackage size={14} />
            <span>Dashboard / Orders</span>
          </div>

          <h2 className="text-2xl font-bold">Orders</h2>

          <p className="text-sm text-base-content/50 mt-1">
            Manage customer orders and update their status.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm font-semibold bg-base-100 border border-base-300 rounded-lg px-4 h-10">
          <FiShoppingBag className="text-primary" size={17} />
          {orders.length} Total Orders
        </div>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {ORDER_STATUSES.map((status) => {
          const Icon = STATUS_ICONS[status];

          return (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                statusFilter === status
                  ? "border-primary bg-primary/5"
                  : "border-base-300 bg-base-100 hover:border-primary/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-base-content/60">
                  {formatStatus(status)}
                </span>

                <Icon size={17} className="text-base-content/50" />
              </div>

              <p className="text-2xl font-bold mt-2">{statusCounts[status]}</p>
            </button>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="bg-base-100 border border-base-300 rounded-xl overflow-hidden">
        <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-base-200">
          <div>
            <h3 className="font-semibold">All Orders</h3>

            <p className="text-xs text-base-content/50 mt-1">
              View customer orders and manage delivery status.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <FiSearch
                className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40"
                size={16}
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tracking ID, name..."
                className="w-full h-10 pl-9 pr-3 rounded-lg border border-base-300 bg-base-100 text-sm outline-none focus:border-primary"
              />
            </div>

            {/* Status Filter */}
            <div className="relative w-full sm:w-44">
              <FiFilter
                className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40 pointer-events-none"
                size={15}
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full h-10 pl-9 pr-9 rounded-lg border border-base-300 bg-base-100 text-sm outline-none focus:border-primary appearance-none cursor-pointer"
              >
                <option value="all">All Statuses</option>

                {ORDER_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {formatStatus(status)}
                  </option>
                ))}
              </select>

              <FiChevronDown
                className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 pointer-events-none"
                size={15}
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-base-200/60 text-base-content/60 text-xs">
                <th className="text-left font-semibold px-5 py-4">#</th>
                <th className="text-left font-semibold px-5 py-4">Order</th>
                <th className="text-left font-semibold px-5 py-4">Customer</th>
                <th className="text-left font-semibold px-5 py-4">Date</th>
                <th className="text-left font-semibold px-5 py-4">Items</th>
                <th className="text-left font-semibold px-5 py-4">Total</th>
                <th className="text-left font-semibold px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order, index) => {
                const isUpdating = loadingId === order._id;
                const currentStatus = order.status || "pending";
                const firstItem = order.items?.[0];
                const customerImage = getCustomerImage(order);
                const customerName = order.username || "Guest User";

                return (
                  <tr
                    key={order._id}
                    className="border-t border-base-200 hover:bg-base-200/30 transition"
                  >
                    <td className="px-5 py-4 text-base-content/50">
                      {index + 1}
                    </td>

                    {/* Order Information */}
                    <td className="px-5 py-4 min-w-[220px]">
                      <div className="flex items-center gap-3">
                        {firstItem?.image ? (
                          <img
                            src={firstItem.image}
                            alt={firstItem.title || "Product"}
                            className="w-12 h-12 rounded-lg object-cover border border-base-300 bg-base-200 shrink-0"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-base-200 flex items-center justify-center shrink-0">
                            <FiPackage
                              size={20}
                              className="text-base-content/40"
                            />
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="font-semibold whitespace-nowrap">
                            {order.trackingId || "N/A"}
                          </p>

                          <p className="text-xs text-base-content/40 mt-1">
                            #{order._id?.slice(-8)}
                          </p>

                          <p className="text-xs text-base-content/50 mt-1 truncate max-w-[150px]">
                            {firstItem?.title || "No product"}
                            {order.items?.length > 1 &&
                              ` +${order.items.length - 1} more`}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Customer Information */}
                    <td className="px-5 py-4 min-w-[220px]">
                      <div className="flex items-center gap-3">
                        {customerImage ? (
                          <img
                            src={customerImage}
                            alt={customerName}
                            className="w-10 h-10 rounded-full object-cover border border-base-300 shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0">
                            {getInitials(customerName)}
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="font-semibold truncate">
                            {customerName}
                          </p>

                          <p className="text-xs text-base-content/50 mt-1 flex items-center gap-1">
                            <FiMail size={11} className="shrink-0" />
                            <span className="truncate">
                              {order.email || "N/A"}
                            </span>
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="px-5 py-4 whitespace-nowrap text-base-content/60">
                      {formatDate(order.createdAt)}
                    </td>

                    {/* Items */}
                    <td className="px-5 py-4">{getTotalItems(order.items)}</td>

                    {/* Total */}
                    <td className="px-5 py-4 font-semibold whitespace-nowrap">
                      ৳{(Number(order.totalPrice) || 0).toLocaleString()}
                    </td>

                    {/* Update Status */}
                    <td className="px-5 py-4 min-w-[155px]">
                      <div className="relative">
                        <select
                          value={currentStatus}
                          disabled={isUpdating}
                          onChange={(e) =>
                            handleStatusChange(order._id, e.target.value)
                          }
                          className={`w-full h-9 px-3 pr-8 rounded-lg text-xs font-semibold outline-none appearance-none cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                            STATUS_STYLES[currentStatus] ||
                            "bg-base-200 text-base-content"
                          }`}
                        >
                          {ORDER_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {formatStatus(status)}
                            </option>
                          ))}
                        </select>

                        {isUpdating ? (
                          <span className="loading loading-spinner loading-xs absolute right-2 top-1/2 -translate-y-1/2" />
                        ) : (
                          <FiChevronDown
                            size={14}
                            className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredOrders.length === 0 && (
            <div className="py-16 text-center">
              <FiPackage
                size={35}
                className="mx-auto text-base-content/20 mb-3"
              />

              <h3 className="font-semibold">No Orders Found</h3>

              <p className="text-xs text-base-content/50 mt-1">
                {search || statusFilter !== "all"
                  ? "Try changing your search or status filter."
                  : "Customer orders will appear here."}
              </p>
            </div>
          )}
        </div>

        <div className="px-5 py-3 border-t border-base-200 text-xs text-base-content/50">
          Showing {filteredOrders.length} of {orders.length} orders
        </div>
      </div>
    </div>
  );
}
