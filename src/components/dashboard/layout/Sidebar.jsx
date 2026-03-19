// src/components/dashboard/layout/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import authApi from "../../../api/authApi";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FileText,
  Globe,
  MessageCircle,
  LogOut,
  Hash,
} from "lucide-react";

const Sidebar = ({ sidebarOpen, setSidebarOpen, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const res = await authApi.logout();
      console.log(res);
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      onLogout()
      // Fallback logout
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      navigate("/login");
    }
  };

  const navItems = [
    {
      id: "dashboard",
      path: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    { id: "users", path: "/users", label: "Users", icon: Users },
    { id: "posts", path: "/posts", label: "Posts", icon: FileText },
    {
      id: "communities",
      path: "/communities",
      label: "Communities",
      icon: Globe,
    },
    { id: "topics", path: "/topics", label: "Topics", icon: Hash },
    {
      id: "comments",
      path: "/comments",
      label: "Comments",
      icon: MessageCircle,
    },
  ];

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div
        className={`fixed lg:static inset-y-0 left-0 w-72 bg-gradient-to-b from-white to-purple-50 border-r border-purple-100 z-30 transform transition-transform duration-200 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-24 flex items-center px-8 border-b border-purple-100">
          <div className="w-10 h-10 purple-gradient rounded-xl flex items-center justify-center mr-4">
            <LayoutDashboard className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-gradient-purple">
            Jawab
          </span>
        </div>

        <nav className="p-6 space-y-2 mt-4">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.id === "dashboard"}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "purple-gradient text-white font-semibold "
                    : "text-gray-600 hover:bg-purple-50 hover:text-purple-700"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    size={20}
                    className={isActive ? "text-white" : "text-purple-500"}
                  />
                  <span>{item.label}</span>
                  {item.id === "comments" && (
                    <span
                      className={`ml-auto text-xs font-bold px-2 py-1 rounded-full ${
                        isActive
                          ? "bg-white/30 text-white"
                          : "bg-purple-100 text-purple-600"
                      }`}
                    >
                      3
                    </span>
                  )}
                  {item.id === "topics" && (
                    <span
                      className={`ml-auto text-xs font-bold px-2 py-1 rounded-full ${
                        isActive
                          ? "bg-white/30 text-white"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      Hot
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-purple-100">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 w-full text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Log Out</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
