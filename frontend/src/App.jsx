import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import TaskDetail from "./components/TaskDetail";
import { useState, useEffect } from "react";

const App = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Update isDesktop on window resize
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <Router>
      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          isDesktop={isDesktop}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        {/* Main content area */}
        <div className="flex-1 min-h-screen">
          {/* Navbar */}
          <Navbar
            sidebarWidth={isDesktop ? 250 : 0}
            isDesktop={isDesktop}
            setMobileOpen={setMobileOpen}
          />

          {/* Routes */}
          <Routes>
            <Route path="/" element={<Dashboard isDesktop={isDesktop} />} />
            <Route path="/task/:id" element={<TaskDetail />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
