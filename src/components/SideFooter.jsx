import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  FileText,
  TerminalSquare,
  User,
  Settings,
  ChevronRight,
  Terminal,
  LayoutDashboard,
} from "lucide-react";

const SideFooter = ({ isOpen }) => {
  const navItems = [
    { icon: LayoutDashboard, path: "/" },
    { icon: FileText, path: "/articles" },
    { icon: Terminal, path: "/playground" },
    { icon: User, path: "/about" },
  ];

  return (
    <div
      className={`w-20 bg-[#13161F] h-screen fixed left-0 top-0 border-r border-[#222732] flex flex-col items-center py-6 z-50 transition-transform duration-300 md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-cyan-400 rounded-xl flex items-center justify-center text-white font-bold mb-8 shadow-lg shadow-blue-500/20">
        <span className="font-mono text-sm">
          <Terminal color="#ffffff" />
        </span>
      </div>

      <nav className="flex-1 w-full flex flex-col items-center gap-4">
        {navItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                isActive
                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  : "text-gray-500 hover:text-gray-300 hover:bg-[#222732]"
              }`
            }
          >
            <item.icon size={20} />
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto">
        <button className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-500 hover:text-gray-300 hover:bg-[#222732]">
          <Settings size={20} />
        </button>
      </div>
    </div>
  );
};

export default SideFooter;
