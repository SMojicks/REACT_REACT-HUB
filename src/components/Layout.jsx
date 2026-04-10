import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SideFooter from "./SideFooter";
import TopNav from "./TopNav";

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const getPageInfo = () => {
    switch (location.pathname) {
      case "/articles":
        return { title: "Articles", version: "v18.3.0" };
      case "/playground":
        return { title: "Playground", version: "v18.3.0" };
      case "/about":
        return { title: "About", version: "v18.3.0" };
      default:
        return { title: "Dashboard", version: "v18.3.0" };
    }
  };

  const { title, version } = getPageInfo();

  return (
    <div className="min-h-screen bg-[#020618] text-white flex font-sans">
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <SideFooter isOpen={isMobileMenuOpen} />

      <div className="md:ml-20 flex-1 flex flex-col min-h-screen w-full">
        <TopNav
          title={title}
          version={version}
          onMenuClick={() => setIsMobileMenuOpen(true)}
        />
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
