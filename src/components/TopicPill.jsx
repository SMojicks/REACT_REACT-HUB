import React from "react";

const TopicPill = ({ label, count, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2 m-1 text-md rounded-full   transition-colors flex items-center gap-2 ${
        active
          ? "bg-[#6366F1] text-white"
          : "bg-[#1D293D] text-gray-400 hover:bg-[#2A303C] hover:text-gray-200"
      }`}
    >
      <span>{label}</span>
      {/* Badge for the count */}
      {count !== undefined && (
        <span
          className={`px-1.5 py-0.5 rounded-full text-[10px] ${
            active ? "bg-white text-[#6366F1]" : "bg-[#314158] text-gray-500"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
};

export default TopicPill;
