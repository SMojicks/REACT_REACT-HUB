import React from "react";
import { Link } from "react-router-dom";
import {
  Zap,
  Anchor,
  Server,
  Sparkles,
  UserCheck,
  GitBranch,
  Palette,
  Smartphone,
  ArrowUpRight,
  Clock,
} from "lucide-react";

const IconMap = {
  Zap,
  Anchor,
  Server,
  Sparkles,
  UserCheck,
  GitBranch,
  Palette,
  Smartphone,
};

const ArticleCard = ({ article, isFeatured = false }) => {
  const IconComponent = IconMap[article.icon] || Zap;

  // Dynamically set background and border colors for featured cards
  const getCardStyles = () => {
    if (!isFeatured)
      return "bg-[#080E22] border-[#222732] hover:border-gray-600";

    // Match the dark purple theme
    if (article.color.includes("purple")) {
      return "bg-[#1C172B] border-[#2D2442] hover:border-purple-500/50";
    }
    // Match the dark teal theme
    if (article.color.includes("emerald")) {
      return "bg-[#122627] border-[#1B3A3B] hover:border-teal-500/50";
    }
    // Fallback for other potential featured colors
    if (article.color.includes("blue")) {
      return "bg-[#131C2D] border-[#1D2B44] hover:border-blue-500/50";
    }

    return "bg-[#080E22] border-[#222732] hover:border-gray-600";
  };

  return (
    <Link
      to={`/articles/${article.id}`}
      className={`flex flex-col rounded-xl p-5 border transition-colors ${getCardStyles()} ${isFeatured ? "h-full" : ""}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div
          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${article.color} flex items-center justify-center`}
        >
          <IconComponent size={20} className="text-white" />
        </div>
        <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 bg-[#222732]/50 px-2 py-1 rounded-2xl border border-white/20">
          {article.difficulty}
        </span>
      </div>

      <h3
        className={`font-bold text-white mb-2 ${isFeatured ? "text-xl" : "text-lg"}`}
      >
        {article.title}
      </h3>

      {isFeatured && (
        <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed">
          {article.excerpt}
        </p>
      )}

      {!isFeatured && (
        <div className="flex gap-2 flex-wrap mb-4 mt-2">
          {article.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[10px] bg-[#222732] text-gray-300 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between pt-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-[10px] font-bold text-white">
            {article.author.charAt(0)}
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-gray-200">{article.author}</span>
            <span className="text-[10px] text-gray-500">{article.role}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="flex gap-2 items-center">
            <Clock size={14} color="#8999B1" /> {article.readTime}
          </span>
          <ArrowUpRight size={14} className="hover:text-white cursor-pointer" />
        </div>
      </div>
    </Link>
  );
};

export default ArticleCard;
