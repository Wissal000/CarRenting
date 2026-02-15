import { useState } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import { Car, ClipboardList, Heart, User, Menu } from "lucide-react";
import { useEffect } from "react";

export default function CustomerLayout() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();
  const [userName, setUserName] = useState("");

  const navItems = [
    { name: "Our Cars", to: "/customer", icon: Car },
    { name: "My Bookings", to: "/customer/bookings", icon: ClipboardList },
    { name: "Favourite", to: "/customer/favourite", icon: Heart },
  ];

  // read from localStorage on mount
  useEffect(() => {
    const userName = localStorage.getItem("username");
    if (userName) setUserName(userName);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 px-6 py-3 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-4">
          <img src="/logo.png" className="h-18 drop-shadow-lg w-30" alt="logo" />
        </div>

        {/* Center: Navigation */}
        <nav className="hidden md:flex gap-4 bg-black backdrop-blur-md rounded-full px-4 py-2 shadow-lg">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenu(false)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300
          ${
            active
              ? "bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 text-white shadow-lg"
              : "text-[#6F6154] hover:bg-[#EFE4D8] hover:text-[#5C4430]"
          }
        `}
              >
                <Icon
                  className={`h-5 w-5 ${active ? "text-white" : "text-[#7A6B5F]"}`}
                />
                <span className="text-sm font-semibold">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right: User & Mobile menu */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 bg-[#EFE4D8] px-3 py-1.5 rounded-full">
            <User className="h-4 w-4 text-[#5C4430]" />
            <span className="text-xs font-medium text-[#5C4430]">
              {userName || "Customer"}
            </span>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-[#7A6B5F] hover:bg-[#EFE4D8]"
            onClick={() => setMobileMenu(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>

      {/* Mobile menu overlay */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/20"
            onClick={() => setMobileMenu(false)}
          />
          <div className="absolute top-0 right-0 h-full w-72 bg-[#FBF8F4] border-l border-[#E6DDD2] shadow-xl p-6">
            <div className="mb-8">
              <p className="text-xs text-[#8B7C6B]">Signed in as</p>
              <p className="text-sm font-semibold text-[#5C4430]">Customer</p>
            </div>

            <nav className="flex flex-col gap-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.to;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenu(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition
                      ${
                        active
                          ? "bg-[#C8A78E] text-white"
                          : "text-[#6F6154] hover:bg-[#EFE4D8]"
                      }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{item.name}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
