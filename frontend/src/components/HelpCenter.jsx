import React from "react";
import { FiHelpCircle } from "react-icons/fi";

const HelpCenter = ({ isSidebarOpen }) => {
  return (
    <div className="p-3">
      {isSidebarOpen ? (
        // === Expanded: Rectangle card ===
        <div className="rounded-2xl bg-gradient-to-b from-gray-900 to-gray-700 p-5 text-white text-center">
          <div className="mx-auto mb-3 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
            <FiHelpCircle />
          </div>
          <div className="text-sm font-semibold mb-2">Having trouble?</div>
          <button className="text-xs border border-white/30 rounded-lg px-3 py-2">
            Go to Help Center
          </button>
        </div>
      ) : (
        // === Collapsed: Just icon ===
        <button className="w-10 h-10 rounded-full bg-gray-800 text-white flex items-center justify-center shadow mx-auto">
          <FiHelpCircle className="text-lg" />
        </button>
      )}
    </div>
  );
};

export default HelpCenter;
