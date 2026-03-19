// src/components/dashboard/users/UsersHeader.jsx
import React, { useState, useEffect } from "react";
import { UserPlus, Search, Filter, X } from "lucide-react";
import userApi from "../../../api/userApi";

const UsersHeader = React.memo(({ 
  userCount, 
  onAddClick,
  onSearch,
  onRoleFilter,
  onStatusFilter,
  loading = false
}) => {
  const [showFilters, setShowFilters] = useState(false);
  const [localSearchTerm, setLocalSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [meta, setMeta] = useState({
    limit: 0,
    page: 0,
    total: 0,
    total_pages: 0,
  });

  // Load initial users data
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const res = await userApi.getUsers();
        console.log(res.data);
        setMeta(res.data.meta || {
          limit: 0,
          page: 0,
          total: userCount || 0,
          total_pages: 0,
        });
      } catch (err) {
        console.log(err);
        setMeta({
          limit: 0,
          page: 0,
          total: userCount || 0,
          total_pages: 0,
        });
      }
    };
    loadUsers();
  }, [userCount]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onSearch) {
        onSearch(localSearchTerm);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [localSearchTerm, onSearch]);

  const handleRoleChange = (e) => {
    const role = e.target.value;
    setSelectedRole(role);
    if (onRoleFilter) onRoleFilter(role);
  };

  const handleStatusChange = (e) => {
    const status = e.target.value;
    setSelectedStatus(status);
    if (onStatusFilter) onStatusFilter(status);
  };

  const clearFilters = () => {
    setLocalSearchTerm("");
    setSelectedRole("all");
    setSelectedStatus("all");
    if (onSearch) onSearch("");
    if (onRoleFilter) onRoleFilter("all");
    if (onStatusFilter) onStatusFilter("all");
  };

  const hasActiveFilters = localSearchTerm || selectedRole !== "all" || selectedStatus !== "all";

  return (
    <div className="p-6 border-b border-purple-100">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800">All Users</h3>
          <p className="text-sm text-gray-500 mt-1">
            {loading ? (
              <span className="flex items-center">
                <span className="w-3 h-3 border-2 border-purple-200 border-t-purple-600 rounded-full animate-spin mr-2"></span>
                Loading...
              </span>
            ) : (
              `Total Users: ${meta.total || userCount}`
            )}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search users..."
              value={localSearchTerm}
              onChange={(e) => setLocalSearchTerm(e.target.value)}
              disabled={loading}
              className="w-full sm:w-64 pl-10 pr-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
            />
            {localSearchTerm && (
              <button
                onClick={() => setLocalSearchTerm("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Filter Toggle Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            disabled={loading}
            className={`flex items-center justify-center gap-2 px-4 py-2 border rounded-lg transition-colors ${
              showFilters || hasActiveFilters
                ? "bg-purple-50 border-purple-300 text-purple-700"
                : "border-purple-200 text-gray-700 hover:bg-purple-50"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Filter size={18} />
            <span>Filters</span>
            {(hasActiveFilters) && (
              <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
            )}
          </button>

          {/* Add User Button */}
          <button
            onClick={onAddClick}
            disabled={loading}
            className="purple-gradient hover:bg-gradient-to-r hover:from-purple-700 hover:to-purple-900 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all shadow-purple-glow hover:shadow-purple-glow disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <UserPlus size={18} />
            <span>Add User</span>
          </button>
        </div>
      </div>

      {/* Active Filters Indicator */}
      {hasActiveFilters && (
        <div className="mb-4 p-3 bg-purple-50 rounded-lg flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-600">Active filters:</span>
          
          {localSearchTerm && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-white border border-purple-200 rounded-full text-sm">
              Search: "{localSearchTerm}"
              <button
                onClick={() => setLocalSearchTerm("")}
                className="text-gray-400 hover:text-gray-600 ml-1"
              >
                <X size={14} />
              </button>
            </span>
          )}
          
          {selectedRole !== "all" && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-white border border-purple-200 rounded-full text-sm">
              Role: {selectedRole}
              <button
                onClick={() => {
                  setSelectedRole("all");
                  if (onRoleFilter) onRoleFilter("all");
                }}
                className="text-gray-400 hover:text-gray-600 ml-1"
              >
                <X size={14} />
              </button>
            </span>
          )}
          
          {selectedStatus !== "all" && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-white border border-purple-200 rounded-full text-sm">
              Status: {selectedStatus}
              <button
                onClick={() => {
                  setSelectedStatus("all");
                  if (onStatusFilter) onStatusFilter("all");
                }}
                className="text-gray-400 hover:text-gray-600 ml-1"
              >
                <X size={14} />
              </button>
            </span>
          )}
          
          <button
            onClick={clearFilters}
            className="ml-auto text-sm text-purple-600 hover:text-purple-800 font-medium"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Filters Panel */}
      {showFilters && (
        <div className="mt-4 p-4 bg-white border border-purple-100 rounded-lg shadow-sm animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Role Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role
              </label>
              <select
                value={selectedRole}
                onChange={handleRoleChange}
                disabled={loading}
                className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="all">All Roles</option>
                <option value="admin">Admin</option>
                <option value="moderator">Moderator</option>
                <option value="user">User</option>
                <option value="pro">Pro User</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={selectedStatus}
                onChange={handleStatusChange}
                disabled={loading}
                className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
                <option value="pending">Pending</option>
                <option value="banned">Banned</option>
              </select>
            </div>

            {/* Sort Options */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <select
                disabled={loading}
                className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name_asc">Name (A-Z)</option>
                <option value="name_desc">Name (Z-A)</option>
                <option value="role">Role</option>
              </select>
            </div>
          </div>

          {/* Filter Actions */}
          <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
            <span className="text-sm text-gray-500">
              {hasActiveFilters ? "Filters applied" : "No filters applied"}
            </span>
            <div className="flex gap-2">
              <button
                onClick={clearFilters}
                disabled={!hasActiveFilters || loading}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Reset
              </button>
              <button
                onClick={() => setShowFilters(false)}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

UsersHeader.displayName = "UsersHeader";
export default UsersHeader;