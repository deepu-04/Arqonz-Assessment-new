import React, { useState } from "react";
import { FiHome, FiGrid, FiUsers, FiMessageSquare, FiSettings, FiMenu, FiBook, FiX } from "react-icons/fi";
import HelpCenter from "./HelpCenter";

const EXPANDED_WIDTH = 250;
const COLLAPSED_WIDTH = 80;

const Sidebar = ({ isDesktop, mobileOpen, setMobileOpen }) => {
  const [expanded, setExpanded] = useState(true);

  const sidebarWidth = expanded ? EXPANDED_WIDTH : COLLAPSED_WIDTH;

  return (
    <>
      {/* Mobile Toggle Button */}
      {!isDesktop && (
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="fixed top-4 left-4 z-50 p-2 text-gray-700 md:hidden"
        >
          {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      )}

      {/* Sidebar */}
      <aside
        style={{
          width: `${sidebarWidth}px`,
          transition: "width 300ms ease",
          paddingTop: "64px",
        }}
        className={`fixed inset-y-0 left-0 bg-white border-r z-40 flex flex-col transform transition-transform duration-300
          ${isDesktop ? "" : mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-3 py-3 border-b h-40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center rounded-md bg-blue-600 text-white">
              <FiBook className="text-lg" />
            </div>
            {expanded && <span className="font-semibold text-gray-900 text-lg">DNX</span>}
          </div>
          <button onClick={() => setExpanded((v) => !v)} className="p-2 rounded-lg hover:bg-gray-100">
            <FiMenu />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1 px-2 py-4 flex-1">
          <NavItem icon={<FiHome />} label="Overview" expanded={expanded} />
          <NavItem icon={<FiGrid />} label="Task" expanded={expanded} />
          <NavItem icon={<FiUsers />} label="Mentors" expanded={expanded} />
          <NavItem icon={<FiMessageSquare />} label="Message" expanded={expanded} />
          <NavItem icon={<FiSettings />} label="Settings" expanded={expanded} />
        </nav>

        {/* Help Center */}
        <div className="p-4">
          <HelpCenter isSidebarOpen={expanded} />
        </div>
      </aside>
    </>
  );
};

function NavItem({ icon, label, expanded }) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gray-100 text-gray-800 transition-colors ${
        expanded ? "justify-start" : "justify-center"
      }`}
      title={label}
    >
      <span className="text-lg">{icon}</span>
      {expanded && <span className="text-sm">{label}</span>}
    </button>
  );
}

export default Sidebar;
