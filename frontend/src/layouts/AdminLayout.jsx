import { use, useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import {
  FaCar,
  FaPlusCircle,
  FaClipboardList,
  FaTachometerAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function AdminLayout() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const navigate = useNavigate();

  const tabs = [
    { name: "Dashboard", to: "/admin", icon: FaTachometerAlt },
    { name: "Cars", to: "/admin/cars", icon: FaCar },
    { name: "Add Car", to: "/admin/cars/new", icon: FaPlusCircle },
    { name: "Bookings", to: "/admin/bookings", icon: FaClipboardList },
    { name: "Maintenance", to: "/admin/maintenance", icon: FaClipboardList },
  ];

  return (
    <div className="min-h-screen bg-[#121212] text-[#E6DDD2] font-sans flex flex-col">
      {/* Top bar */}
      <header className="flex flex-col sm:flex-row items-center justify-between px-6 py-6 shadow-md">
        <div className="relative">
          {/* small accent line */}
          <span className="absolute -left-4 top-2 h-10 w-1 rounded-full bg-[#C8A78E]" />

          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-semibold text-[#F6EFE7] leading-tight">
              Admin Panel
            </h1>

            <p className="text-sm text-[#9A8F86] max-w-md">
              Manage your fleet and bookings in one clean workspace
            </p>
          </div>
        </div>

        <div className="flex mt-6 gap-4 flex-wrap px-30">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = window.location.pathname === tab.to;

            return (
              <button
                key={tab.name}
                onClick={() => {
                  setActiveTab(tab.name);
                  navigate(tab.to);
                }}
                className={`
          flex items-center gap-1 px-3 py-2 font-semibold rounded-full text-sm transition-all duration-300
          ${
            isActive
              ? "bg-gradient-to-r from-[#C8A78E] to-[#A57C50] text-white shadow-lg transform scale-105"
              : "bg-[#2a2a2a]/40 text-[#E6DDD2] hover:bg-gradient-to-r hover:from-[#C8A78E]/60 hover:to-[#A57C50]/60 hover:text-white"
          }
        `}
              >
                <Icon className="w-4 h-4" />
                {tab.name}
              </button>
            );
          })}
        </div>
      </header>
      {/* Page Content */}
      <main className="flex-1 px-6 sm:px-10 py-8">
        <div className="rounded-3xl p-6 shadow-lg min-h-[60vh]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
