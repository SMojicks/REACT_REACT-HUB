import React from "react";
import { Search, Bell, Menu } from "lucide-react";

const TopNav = ({ title, version, onMenuClick }) => {
  return (
    <header className="h-20 w-full flex items-center justify-between px-8 bg-[#020618]/80 backdrop-blur-md sticky top-0 z-40 border-b border-[#222732]">
      <div className="flex items-center gap-3">
        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={onMenuClick}
        >
          <Menu size={24} />
        </button>
        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
          {title}
        </h1>
        {version && (
          <span className="hidden sm:block text-xs font-medium bg-[#1A202C] border border-[#2D3748] text-gray-400 px-2 py-0.5 rounded-full">
            {version}
          </span>
        )}
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          {" "}
          {/* Added hidden md:block */}
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            placeholder="Search... ⌘K"
            className="bg-[#13161F] border border-[#222732] rounded-full py-1.5 pl-9 pr-4 text-sm text-gray-300 focus:outline-none focus:border-blue-500 w-64"
          />
        </div>
        <button className="text-gray-400 hover:text-white transition-colors relative">
          <Bell size={20} />
          <span className="absolute 0 right-0 w-2 h-2 bg-blue-500 rounded-full border border-[#0B0E14]"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-sm font-bold text-white cursor-pointer ring-2 ring-purple-600/30">
          JD
        </div>
      </div>
    </header>
  );
};

export default TopNav;
