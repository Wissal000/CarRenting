import { useState, useEffect } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import { Car, ClipboardList, Heart, User, Menu, X } from "lucide-react";

export default function CustomerLayout() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();
  const [userName, setUserName] = useState("");

  const navItems = [
    { name: "Our Cars", to: "/customer", icon: Car },
    { name: "My Bookings", to: "/customer/bookings", icon: ClipboardList },
    { name: "Favourite", to: "/customer/favourite", icon: Heart },
  ];

  useEffect(() => {
    const userName = localStorage.getItem("username");
    if (userName) setUserName(userName);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col overflow-x-hidden">
      {/* Header */}
      {/* Header */}
      <header className="sticky top-0 z-50">
        <div className="relative overflow-hidden border-b border-[#DDD6C5]">
          {/* background layer */}
          <div className="pointer-events-none absolute inset-0">
            {/* base dark panel */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#101010] via-[#1C1C1C] to-[#0A0A0A]" />

            {/* diagonal automotive lines */}
            <div
              className="absolute -inset-[40%] rotate-[-18deg] opacity-[0.08]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #D4AF37 0px, #D4AF37 1px, transparent 1px, transparent 120px)",
              }}
            />

            {/* subtle gold sweep */}
            <div
              className="absolute top-0 left-[15%] h-full w-[240px] opacity-25"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(212,175,55,0.3), transparent)",
              }}
            />
          </div>

          {/* real header content */}
          <div className="relative">
            <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  className="h-14 w-auto rounded-lg shadow-md"
                  alt="Logo"
                />
              </div>

              {/* Desktop nav */}
              <div className="hidden md:flex items-center gap-2 bg-black/60 backdrop-blur-md px-2 py-2 rounded-full shadow-lg border border-white/10">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname === item.to;

                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all
                  ${
                    active
                      ? "bg-[#D4AF37] text-black shadow-md"
                      : "text-[#E5C974] hover:bg-white/10"
                  }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          active ? "text-black" : "text-[#E5C974]"
                        }`}
                      />
                      {item.name}
                    </NavLink>
                  );
                })}
              </div>

              {/* User + mobile */}
              <div className="flex items-center gap-3">
                {/* User pill */}
                <div className="hidden sm:flex items-center gap-2 bg-[#FFF8EE]/90 backdrop-blur px-3 py-1 rounded-full shadow-sm border border-[#E6DDD2]/50">
                  <div className="h-7 w-7 rounded-full bg-[#D4AF37] flex items-center justify-center">
                    <User className="h-4 w-4 text-black" />
                  </div>
                  <span className="text-sm font-medium text-[#5C4430]">
                    {userName || "Customer"}
                  </span>
                </div>

                <button
                  onClick={() => setMobileMenu(true)}
                  className="md:hidden p-2 rounded-xl border border-white/20 bg-black/60 backdrop-blur text-[#E5C974]"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="relative flex-1 overflow-hidden">
        {/* background layer */}
        <div className="pointer-events-none absolute inset-0">
          {/* base dark panel */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#101010] via-[#1C1C1C] to-[#0A0A0A]" />

          {/* diagonal automotive lines */}
          <div
            className="absolute -inset-[40%] rotate-[-18deg] opacity-[0.07]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #D4AF37 0px, #D4AF37 1px, transparent 1px, transparent 120px)",
            }}
          />

          {/* subtle gold spotlight center */}
          <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#D4AF37]/10 blur-[120px]" />

          {/* soft edge fade */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
        </div>

        {/* content */}
        <div className="relative max-w-7xl w-full mx-auto px-5 py-6 text-[#FAF6F0]">
          <Outlet />
        </div>
      </main>

      {/* Mobile drawer */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setMobileMenu(false)}
          />

          <div className="absolute right-0 top-0 h-full w-[78%] max-w-xs bg-[#FBF8F4] shadow-2xl border-l border-[#E6DDD2] flex flex-col">
            {/* Header */}
            <div className="p-5 border-b border-[#E6DDD2] flex items-center justify-between">
              <div>
                <p className="text-xs text-[#8B7C6B]">Signed in as</p>
                <p className="text-sm font-semibold text-[#5C4430]">
                  {userName || "Customer"}
                </p>
              </div>

              <button
                onClick={() => setMobileMenu(false)}
                className="p-2 rounded-lg hover:bg-[#EFE4D8]"
              >
                <X className="h-5 w-5 text-[#6F6154]" />
              </button>
            </div>

            {/* Nav */}
            <div className="flex-1 p-5">
              <nav className="flex flex-col gap-3">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname === item.to;

                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenu(false)}
                      className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all
                        ${
                          active
                            ? "bg-[#D4AF37] text-black shadow"
                            : "bg-white text-[#6F6154] border border-[#E6DDD2] hover:bg-[#EFE4D8]"
                        }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            {/* Footer accent */}
            <div className="p-5">
              <div className="rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E6C86E] p-4 text-black text-sm font-semibold shadow-md">
                Drive in style.
                <div className="text-xs font-normal opacity-80 mt-1">
                  Premium experience for our customers
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
