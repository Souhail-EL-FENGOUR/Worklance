import React from "react";
import { useLocation } from "react-router-dom";
import { Bell, Search, User, ChevronDown } from "lucide-react";

const routeTitles = {
  "/": "Dashboard",
  "/clients": "Clients",
  "/projects": "Projects",
  "/milestones": "Milestones",
  "/invoices": "Invoices",
  "/payments": "Payments",
  "/proofs": "Proofs",
  "/files": "Files",
  "/settings": "Settings",
};

function Navbar() {
  const location = useLocation();
  const title = routeTitles[location.pathname] || "Dashboard";

  return (
    <div className="h-24 bg-white px-8 flex items-center justify-between border-b border-gray-50">
      {/* Left: Title & Breadcrumbs */}
      <div className="flex flex-col gap-0.5">
        <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
        {location.pathname !== "/" && (
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>Dashboard</span>
            <span className="text-[10px]">/</span>
            <span className="text-gray-500 font-bold">{title}</span>
          </div>
        )}
      </div>

      {/* Right side: Search, Notifications, Profile */}
      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="relative w-80">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </span>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-2 bg-[#f9fafb] border border-gray-100 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/5 focus:bg-white transition-all"
            placeholder="Search anything..."
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-gray-400 hover:text-blue-600 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>
        
        {/* Profile */}
        <button className="flex items-center gap-2 pl-4 border-l border-gray-100 hover:opacity-80 transition-all">
          <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">
            Y
          </div>
          <ChevronDown className="h-4 w-4 text-gray-400" />
        </button>
      </div>
    </div>
  );
}

export default Navbar;
