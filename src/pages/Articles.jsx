import React, { useState, useEffect, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PulseLoader } from "react-spinners";
import ArticleCard from "../components/ArticleCard";
import TopicPill from "../components/TopicPill";
import blogs from "../data/reactBlogs.json";

const Articles = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filteredBlogs, setFilteredBlogs] = useState(blogs);

  const categories = [
    "All",
    "Internals",
    "Hooks",
    "Server Components",
    "New Features",
    "Accessibility",
    "State Management",
    "Styling",
    "React Native",
  ];

  // Calculate the number of articles per category dynamically
  const categoryCounts = useMemo(() => {
    const counts = { All: blogs.length };
    categories.forEach((cat) => {
      if (cat !== "All") {
        counts[cat] = blogs.filter((blog) => blog.category === cat).length;
      }
    });
    return counts;
  }, []);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      let result = blogs;
      if (activeFilter !== "All") {
        result = result.filter((b) => b.category === activeFilter);
      }
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        result = result.filter(
          (b) =>
            b.title.toLowerCase().includes(query) ||
            b.author.toLowerCase().includes(query) ||
            b.tags.some((tag) => tag.toLowerCase().includes(query)), 
        );
      }
      setFilteredBlogs(result);
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [searchQuery, activeFilter]);

  return (
    <div className="space-y-6 pb-12">
      <h2 className="text-2xl font-bold text-white mb-2">All Articles</h2>

      <div className="flex gap-4">
        <div className="relative flex-grow">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles, authors, or tags..."
            className="w-full bg-[#080E22] border border-[#222732] rounded-xl py-3 pl-12 pr-10 text-sm text-gray-300 focus:outline-none focus:border-[#6366F1]"
          />
          {searchQuery && (
            <X
              size={16}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-white"
              onClick={() => setSearchQuery("")}
            />
          )}
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`px-4 py-3 rounded-xl border flex items-center gap-2 text-sm font-medium transition-colors ${
            showFilters || activeFilter !== "All"
              ? "bg-[#6366F1] border-[#6366F1] text-white"
              : "bg-[#080E22] border-[#222732] text-gray-400 hover:text-white"
          }`}
        >
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      {showFilters && (
        <div className="bg-[#080E22] border border-[#222732] rounded-xl p-5">
          <h4 className="text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-3">
            Filter by Topic
          </h4>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <TopicPill
                key={cat}
                label={cat}
                // Pass the calculated count down to the pill
                count={categoryCounts[cat]}
                active={activeFilter === cat}
                onClick={() => setActiveFilter(cat)}
              />
            ))}
          </div>
        </div>
      )}

      <div className="text-sm text-gray-500 mb-2">
        Showing{" "}
        <span className="font-bold text-white">{filteredBlogs.length}</span> of{" "}
        {blogs.length} articles
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <PulseLoader color="#6366F1" margin={4} size={12} />
        </div>
      ) : filteredBlogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 auto-rows-max items-start">
          {filteredBlogs.map((blog, index) => (
            <ArticleCard
              key={blog.id}
              article={blog}
              isFeatured={index === 0 && activeFilter === "All" && !searchQuery}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 rounded-full bg-[#181C25] flex items-center justify-center mb-4">
            <Search size={24} className="text-gray-500" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            No articles found
          </h3>
          <p className="text-gray-500 mb-6">
            Try adjusting your search or filters
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setActiveFilter("All");
            }}
            className="bg-[#6366F1] hover:bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Articles;
