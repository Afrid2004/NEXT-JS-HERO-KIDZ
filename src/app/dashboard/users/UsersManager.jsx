"use client";

import { useMemo, useState } from "react";
import {
  FiUsers,
  FiSearch,
  FiShield,
  FiCheckCircle,
  FiXCircle,
  FiAlertCircle,
  FiEye,
  FiX,
  FiMail,
  FiCalendar,
  FiRefreshCw,
  FiChevronDown,
  FiUserCheck,
  FiUserX,
  FiLock,
  FiGlobe,
} from "react-icons/fi";

import Swal from "sweetalert2";

import { updateUserRole, updateUserStatus } from "@/actions/server/Auth";

const STATUS_OPTIONS = ["all", "active", "suspended", "deactivated"];

const formatDate = (date) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getUserStatus = (user) => {
  if (user.isSuspended) return "suspended";
  if (!user.isActive) return "deactivated";
  return "active";
};

const getStatusStyle = (status) => {
  const styles = {
    active: "bg-green-50 text-green-700",
    suspended: "bg-amber-50 text-amber-700",
    deactivated: "bg-red-50 text-red-600",
  };

  return styles[status] || "bg-gray-100 text-gray-600";
};

const getRoleStyle = (role) => {
  const styles = {
    superadmin: "bg-purple-50 text-purple-700",
    admin: "bg-blue-50 text-blue-700",
    user: "bg-gray-100 text-gray-600",
  };

  return styles[role] || "bg-gray-100 text-gray-600";
};

const getInitials = (name) => {
  if (!name) return "U";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
};

const showToast = (message, icon = "success") => {
  Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title: message,
    showConfirmButton: false,
    timer: 2500,
    timerProgressBar: true,
  });
};

// User Avatar
function UserAvatar({ user, size = "w-10 h-10", textSize = "text-sm" }) {
  const [imageError, setImageError] = useState(false);

  const showGoogleImage =
    user?.provider === "google" && Boolean(user?.image) && !imageError;

  return (
    <div
      className={`${size} rounded-full bg-[#00152E] text-[#DBFF00] flex items-center justify-center ${textSize} font-bold shrink-0 overflow-hidden`}
    >
      {showGoogleImage ? (
        <img
          src={user.image}
          alt={user.name || "User"}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover rounded-full"
        />
      ) : (
        getInitials(user?.name)
      )}
    </div>
  );
}

// Statistics Card
function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="text-2xl font-bold text-[#00152E] mt-2">{value}</h3>
        </div>

        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

// User Details Modal
function UserDetailsModal({ user, onClose }) {
  if (!user) return null;

  const status = getUserStatus(user);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-[#00152E]">User Details</h2>

            <p className="text-xs text-gray-500 mt-1">
              View complete user information
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center cursor-pointer"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="p-5">
          {/* User Information */}
          <div className="flex items-center gap-4 mb-6">
            <UserAvatar user={user} size="w-16 h-16" textSize="text-xl" />

            <div className="min-w-0">
              <h3 className="font-bold text-lg text-[#00152E] break-words">
                {user.name || "Unknown User"}
              </h3>

              <p className="text-sm text-gray-500 break-all">
                {user.email || "N/A"}
              </p>

              <div className="flex flex-wrap gap-2 mt-2">
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${getRoleStyle(user.role)}`}
                >
                  {user.role || "user"}
                </span>

                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${getStatusStyle(status)}`}
                >
                  {status}
                </span>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-gray-50">
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
                <FiMail />
                Email Address
              </div>

              <p className="text-sm font-medium text-[#00152E] break-all">
                {user.email || "N/A"}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-gray-50">
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
                <FiGlobe />
                Login Provider
              </div>

              <p className="text-sm font-medium text-[#00152E] capitalize">
                {user.provider || "N/A"}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-gray-50">
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
                <FiCalendar />
                Registered At
              </div>

              <p className="text-sm font-medium text-[#00152E]">
                {formatDate(user.createdAt)}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-gray-50">
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
                <FiShield />
                Account Role
              </div>

              <p className="text-sm font-medium text-[#00152E] capitalize">
                {user.role || "user"}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 sm:col-span-2">
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
                <FiRefreshCw />
                Last Updated
              </div>

              <p className="text-sm font-medium text-[#00152E]">
                {formatDate(user.updatedAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#00152E] text-white text-sm font-medium hover:bg-[#00254b] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function UsersManager({
  initialUsers = [],
  currentRole = "user",
  error = "",
}) {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [loadingId, setLoadingId] = useState(null);

  const isSuperAdmin = currentRole === "superadmin";

  // Statistics
  const stats = useMemo(() => {
    return {
      total: users.length,

      active: users.filter((user) => getUserStatus(user) === "active").length,

      suspended: users.filter((user) => getUserStatus(user) === "suspended")
        .length,

      admins: users.filter((user) =>
        ["admin", "superadmin"].includes(user.role),
      ).length,
    };
  }, [users]);

  // Search and Filters
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        (user.name || "").toLowerCase().includes(keyword) ||
        (user.email || "").toLowerCase().includes(keyword);

      const matchesStatus =
        statusFilter === "all" || getUserStatus(user) === statusFilter;

      const matchesRole = roleFilter === "all" || user.role === roleFilter;

      return matchesSearch && matchesStatus && matchesRole;
    });
  }, [users, search, statusFilter, roleFilter]);

  // Update User Status
  const handleStatusChange = async (user, action) => {
    const actionLabels = {
      suspend: "Suspend",
      activate: "Activate",
      deactivate: "Deactivate",
    };

    const actionDescriptions = {
      suspend: "This user will no longer be able to access their account.",
      activate: "This user will be able to access their account again.",
      deactivate: "This user account will be deactivated.",
    };

    const result = await Swal.fire({
      title: `${actionLabels[action]} User?`,
      text: actionDescriptions[action],
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, ${actionLabels[action]}`,
      cancelButtonText: "Cancel",
      confirmButtonColor: action === "activate" ? "#15803d" : "#dc2626",
      cancelButtonColor: "#6b7280",
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    setLoadingId(user._id);

    try {
      const response = await updateUserStatus(user._id, action);

      if (!response.success) {
        showToast(response.message || "Failed to update user", "error");
        return;
      }

      const updatedUser = {
        ...user,
        isActive: action !== "deactivate",
        isSuspended: action === "suspend",
        updatedAt: new Date().toISOString(),
      };

      setUsers((prev) =>
        prev.map((item) => (item._id === user._id ? updatedUser : item)),
      );

      setSelectedUser((prev) => (prev?._id === user._id ? updatedUser : prev));

      showToast(response.message || "User status updated");
    } catch (error) {
      console.error(error);
      showToast("Something went wrong", "error");
    } finally {
      setLoadingId(null);
    }
  };

  // Update User Role
  const handleRoleChange = async (user, newRole) => {
    if (newRole === user.role) return;

    const result = await Swal.fire({
      title: "Change User Role?",
      text: `Change ${user.name}'s role to ${newRole}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, change role",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#00152E",
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    setLoadingId(user._id);

    try {
      const response = await updateUserRole(user._id, newRole);

      if (!response.success) {
        showToast(response.message || "Failed to update role", "error");
        return;
      }

      const updatedUser = {
        ...user,
        role: newRole,
        updatedAt: new Date().toISOString(),
      };

      setUsers((prev) =>
        prev.map((item) => (item._id === user._id ? updatedUser : item)),
      );

      setSelectedUser((prev) => (prev?._id === user._id ? updatedUser : prev));

      showToast(response.message || "User role updated");
    } catch (error) {
      console.error(error);
      showToast("Something went wrong", "error");
    } finally {
      setLoadingId(null);
    }
  };

  // Clear Filters
  const clearFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setRoleFilter("all");
  };

  return (
    <div className="space-y-6 text-[#00152E]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Users Management</h1>

          <p className="text-sm text-gray-500 mt-1">
            Manage your customers and administrator accounts.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <FiUsers size={17} />
          {users.length} Total Accounts
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 text-red-600 text-sm flex items-center gap-2">
          <FiAlertCircle />
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value={stats.total}
          icon={FiUsers}
          color="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Active Users"
          value={stats.active}
          icon={FiCheckCircle}
          color="bg-green-50 text-green-600"
        />

        <StatCard
          title="Suspended Users"
          value={stats.suspended}
          icon={FiXCircle}
          color="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="Administrators"
          value={stats.admins}
          icon={FiShield}
          color="bg-purple-50 text-purple-600"
        />
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-100 rounded-xl p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative md:col-span-2 xl:col-span-2">
            <FiSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={17}
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              className="w-full h-11 pl-10 pr-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-[#00152E]"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none w-full h-11 px-3 pr-9 rounded-lg border border-gray-200 text-sm outline-none focus:border-[#00152E] cursor-pointer"
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status === "all"
                    ? "All Status"
                    : status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>

            <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Role Filter */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="appearance-none w-full h-11 px-3 pr-9 rounded-lg border border-gray-200 text-sm outline-none focus:border-[#00152E] cursor-pointer"
              >
                <option value="all">All Roles</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
                <option value="superadmin">Super Admin</option>
              </select>

              <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            <button
              onClick={clearFilters}
              title="Clear filters"
              className="w-11 h-11 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 cursor-pointer shrink-0"
            >
              <FiRefreshCw size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-[#00152E]">All Users</h2>

            <p className="text-xs text-gray-500 mt-1">
              Showing {filteredUsers.length} of {users.length} accounts
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs text-gray-500">
                <th className="px-5 py-4 font-semibold">USER</th>

                <th className="px-5 py-4 font-semibold">PROVIDER</th>

                <th className="px-5 py-4 font-semibold">ROLE</th>

                <th className="px-5 py-4 font-semibold">STATUS</th>

                <th className="px-5 py-4 font-semibold text-right">ACTIONS</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map((user) => {
                const status = getUserStatus(user);
                const isProtected = user.role === "superadmin";
                const isLoading = loadingId === user._id;

                const canManageStatus =
                  !isProtected && (isSuperAdmin || user.role === "user");

                const canChangeRole = isSuperAdmin && !isProtected;

                return (
                  <tr
                    key={user._id}
                    className="hover:bg-gray-50/70 transition-colors"
                  >
                    {/* User */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <UserAvatar user={user} />

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#00152E]">
                            {user.name || "Unknown User"}
                          </p>

                          <p className="text-xs text-gray-500 mt-1 break-all">
                            {user.email || "No email"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Provider */}
                    <td className="px-5 py-4">
                      <span className="text-xs font-medium text-gray-600 capitalize">
                        {user.provider || "N/A"}
                      </span>
                    </td>

                    {/* Role */}
                    <td className="px-5 py-4">
                      {canChangeRole ? (
                        <div className="relative w-fit">
                          <select
                            value={user.role || "user"}
                            disabled={isLoading}
                            onChange={(e) =>
                              handleRoleChange(user, e.target.value)
                            }
                            className={`appearance-none pl-3 pr-8 py-2 rounded-lg text-xs font-semibold outline-none cursor-pointer disabled:opacity-50 ${getRoleStyle(user.role)}`}
                          >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                          </select>

                          <FiChevronDown
                            size={13}
                            className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
                          />
                        </div>
                      ) : (
                        <span
                          className={`inline-flex px-3 py-1.5 rounded-full text-xs font-semibold capitalize ${getRoleStyle(user.role)}`}
                        >
                          {user.role || "user"}
                        </span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold capitalize ${getStatusStyle(status)}`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {/* View */}
                        <button
                          onClick={() => setSelectedUser(user)}
                          title="View details"
                          className="w-9 h-9 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 flex items-center justify-center cursor-pointer"
                        >
                          <FiEye size={16} />
                        </button>

                        {canManageStatus && (
                          <>
                            {/* Suspend */}
                            {status === "active" && (
                              <button
                                onClick={() =>
                                  handleStatusChange(user, "suspend")
                                }
                                disabled={isLoading}
                                title="Suspend user"
                                className="w-9 h-9 rounded-lg border border-amber-200 text-amber-600 hover:bg-amber-50 flex items-center justify-center cursor-pointer disabled:opacity-50"
                              >
                                <FiLock size={15} />
                              </button>
                            )}

                            {/* Activate Suspended User */}
                            {status === "suspended" && (
                              <button
                                onClick={() =>
                                  handleStatusChange(user, "activate")
                                }
                                disabled={isLoading}
                                title="Activate user"
                                className="w-9 h-9 rounded-lg border border-green-200 text-green-600 hover:bg-green-50 flex items-center justify-center cursor-pointer disabled:opacity-50"
                              >
                                <FiUserCheck size={16} />
                              </button>
                            )}

                            {/* Activate Deactivated User */}
                            {status === "deactivated" && (
                              <button
                                onClick={() =>
                                  handleStatusChange(user, "activate")
                                }
                                disabled={isLoading}
                                title="Activate user"
                                className="w-9 h-9 rounded-lg border border-green-200 text-green-600 hover:bg-green-50 flex items-center justify-center cursor-pointer disabled:opacity-50"
                              >
                                <FiUserCheck size={16} />
                              </button>
                            )}

                            {/* Deactivate */}
                            {status !== "deactivated" && (
                              <button
                                onClick={() =>
                                  handleStatusChange(user, "deactivate")
                                }
                                disabled={isLoading}
                                title="Deactivate user"
                                className="w-9 h-9 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 flex items-center justify-center cursor-pointer disabled:opacity-50"
                              >
                                <FiUserX size={16} />
                              </button>
                            )}
                          </>
                        )}

                        {isLoading && (
                          <FiRefreshCw
                            size={16}
                            className="animate-spin text-gray-400"
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}

              {/* Empty State */}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-3">
                        <FiUsers size={22} />
                      </div>

                      <p className="font-semibold text-gray-700">
                        No users found
                      </p>

                      <p className="text-xs text-gray-400 mt-1">
                        Try changing your search or filters.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-500">
            {filteredUsers.length} users found
          </p>

          <p className="text-xs text-gray-400">User Management</p>
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <UserDetailsModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}
