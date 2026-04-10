import React from "react";
import { Play, Copy } from "lucide-react";

const CodePreview = ({ code, title = "jsx" }) => {
  return (
    <div className="bg-[#13161F] border border-[#222732] rounded-xl overflow-hidden font-mono text-sm h-full flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#222732] bg-[#181C25]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="ml-2 text-gray-500 text-xs">{title}</span>
        </div>
        <div className="flex gap-3 text-gray-500">
          <Play size={16} className="cursor-pointer hover:text-gray-300" />
          <Copy size={16} className="cursor-pointer hover:text-gray-300" />
        </div>
      </div>
      <div className="p-4 text-blue-300 overflow-x-auto whitespace-pre-wrap flex-grow">
        {code}
      </div>
    </div>
  );
};

export default CodePreview;
