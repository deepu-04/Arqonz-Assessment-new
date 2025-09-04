// Navbar.jsx
import React, { useRef, useEffect } from "react";
import { FiSearch, FiBell, FiMenu } from "react-icons/fi";

const Navbar = ({ setMobileOpen = () => {} }) => {
  const headerRef = useRef(null);

  useEffect(() => {
    if (!headerRef.current) return;
    const setHeaderHeight = () => {
      const h = headerRef.current?.offsetHeight || 64;
      document.documentElement.style.setProperty("--app-header-height", `${h}px`);
    };
    setHeaderHeight();
    window.addEventListener("resize", setHeaderHeight);
    return () => window.removeEventListener("resize", setHeaderHeight);
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 bg-white shadow z-50"
    >
      <div className="flex items-center justify-between px-4 h-16">
        {/* Menu button (mobile) */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={() => setMobileOpen(true)}
        >
          <FiMenu />
        </button>

        {/* Title (hidden on small screens, visible on md+) */}
        <h1 className="hidden md:block text-lg md:text-xl font-bold text-gray-900">
          Explore Tasks
        </h1>

        {/* Search bar (desktop) */}
        <div className="hidden md:flex items-center gap-2 bg-gray-100 border border-gray-200 px-3 py-2 rounded-xl w-80">
          <FiSearch className="text-gray-500 shrink-0" />
          <input
            type="search"
            placeholder="Search Task"
            className="bg-transparent outline-none text-sm w-full"
          />
        </div>

        {/* Profile & notifications */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <FiBell className="text-gray-700 text-xl" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full" />
          </div>
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="profile"
            className="w-9 h-9 rounded-full border object-cover"
          />
        </div>
      </div>

      {/* Search bar (mobile) */}
      <div className="px-4 pb-3 md:hidden">
        <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 px-3 py-2 rounded-xl w-full">
          <FiSearch className="text-gray-500 shrink-0" />
          <input
            type="search"
            placeholder="Search Task"
            className="bg-transparent outline-none text-sm w-full"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
