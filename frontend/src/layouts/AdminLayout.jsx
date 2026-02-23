import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { FiHome, FiPlusCircle, FiFileText, FiTool } from "react-icons/fi";
import { FaCar } from "react-icons/fa";
import { motion } from "framer-motion";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Dashboard");

  const tabs = [
    { name: "Dashboard", to: "/admin", icon: FiHome },
    { name: "Cars", to: "/admin/cars", icon: FaCar },
    { name: "Add Car", to: "/admin/cars/new", icon: FiPlusCircle },
    { name: "Bookings", to: "/admin/bookings", icon: FiFileText },
    { name: "Maintenance", to: "/admin/maintenance", icon: FiTool },
  ];

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    const tab = tabs.find((t) => t.name === tabName);
    if (tab) navigate(tab.to);
  };

  return (
    <div className="min-h-screen bg-[#161515] text-[#E6DDD2] font-sans flex flex-col">
      {/* Hero Header */}
      <header className="relative overflow-hidden px-9 py-7">
        {/* soft light layer */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,#C8A78E25,transparent_60%)]"
        />

        {/* animated accent sweep */}
        <motion.div
          initial={{ x: "-40%" }}
          animate={{ x: "140%" }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#C8A78E10] to-transparent blur-2xl"
        />

        {/* content row */}
        <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-center justify-between gap-8">
          {/* LEFT – title */}
          <div className="text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#EAD8C5] to-[#A57C50]"
            >
              Admin Panel
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-2 text-[#9A8F86] max-w-md"
            >
              Manage your fleet, bookings, and maintenance effortlessly.
            </motion.p>
          </div>

          {/* RIGHT – tabs */}
          <div className="flex justify-center lg:justify-end w-full lg:w-auto">
            <div className="flex flex-wrap justify-center gap-3 rounded-full bg-white/5 backdrop-blur-md p-2 border border-white/10 shadow-inner">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.name;

                return (
                  <motion.button
                    key={tab.name}
                    onClick={() => handleTabChange(tab.name)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="relative overflow-hidden px-5 py-2 rounded-full font-semibold text-sm"
                  >
                    {isActive && (
                      <>
                        <motion.div
                          layoutId="tabGlow"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 28,
                          }}
                          className="absolute -inset-1 rounded-full bg-[#C8A78E]/40 blur-lg"
                        />

                        <motion.div
                          layoutId="activeTab"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 28,
                          }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#EAD8C5] to-[#A57C50]"
                        />
                      </>
                    )}

                    <span
                      className={`relative z-10 flex items-center gap-2 transition-colors ${
                        isActive
                          ? "text-[#1d1b17]"
                          : "text-[#E6DDD2] hover:text-white"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 sm:px-12 py-12 bg-[#121212]">
        <div className="rounded-3xl min-h-[70vh] p-8 shadow-xl borde">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
