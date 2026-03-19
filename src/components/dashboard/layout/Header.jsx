// src/components/dashboard/layout/Header.jsx
import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import SearchBar from './SearchBar';
import NotificationDropdown from './NotificationDropdown';
import authApi from '../../../api/authApi';

const Header = ({ activeTab, setSidebarOpen }) => {
  const [username, setUsername] = useState(localStorage.getItem("username") || "");
  const [role, setRole] = useState(localStorage.getItem("role") || "");

  useEffect(() => {
    const fetchProfile = async () => {
  try {
    const res = await authApi.getProfile();
    // console.log("PROFILE RESPONSE:", res);

    const username = res?.data?.username || "Guest";
    setUsername(username);

    // save in localStorage
    localStorage.setItem("username", username);

  } catch (error) {
    console.error("Profile fetch failed:", error);
  }
};


    fetchProfile();
  }, []);

  return (
    <header className="h-24 bg-gradient-to-r from-white to-purple-50/50 border-b border-purple-100 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center">
        <button 
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-2 -ml-2 mr-2 text-purple-600 hover:bg-purple-50 rounded-lg"
        >
          <Menu size={24} />
        </button>
        <h2 className="text-2xl font-bold text-gray-800 capitalize hidden sm:block">
          {activeTab}
        </h2>
      </div>

      <div className="flex items-center space-x-4 md:space-x-6">
        {/* Search */}
        <SearchBar />

        {/* Notifications */}
        <NotificationDropdown />

        {/* User Profile */}
        <div className="flex items-center space-x-3 pl-4 border-l border-purple-100">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-semibold text-gray-800">
              {username || "Admin"}
            </div>
            <div className="text-xs text-purple-500 capitalize">
              {role || "admin"}
            </div>
          </div>

          {/* Avatar */}
          <div className="w-10 h-10 purple-gradient rounded-full flex items-center justify-center text-white font-bold ring-2 ring-offset-2 ring-purple-100">
            {username ? username.charAt(0).toUpperCase() : "A"}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
