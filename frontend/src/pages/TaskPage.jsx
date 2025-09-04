import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Dashboard from "../components/Dashboard";

const TaskPage = () => {
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  // If your Sidebar manages its own expanded state, expose it and pass it here.
  // For quick testing you can toggle sidebarExpanded manually.

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        isDesktop={true}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        // if Sidebar accepts setter for expanded, pass it to keep in sync
      />

      <div className="flex-1">
        <Navbar
          isDesktop={true}
          setMobileOpen={setMobileOpen}
          sidebarWidth={sidebarExpanded ? 256 : 80}
        />

        <main style={{ marginTop: "64px" }}>
          <Dashboard sidebarExpanded={sidebarExpanded} />
        </main>
      </div>
    </div>
  );
};

export default TaskPage;
