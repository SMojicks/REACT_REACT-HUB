import React from "react";
import {
  ArrowRight,
  FileText,
  Users,
  Hash,
  Zap,
  Star,
  TrendingUp,
} from "lucide-react";
import ArticleCard from "../components/ArticleCard";
import CodePreview from "../components/CodePreview";
import blogs from "../data/reactBlogs.json";
import { Link } from "react-router-dom";

const Home = () => {
  const featuredBlogs = blogs.filter((blog) => blog.id === 1 || blog.id === 3);
  const recentBlogs = blogs.slice(0, 3);

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#121044] to-[#210A48] border border-purple-500/20 rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10 max-w-2xl">
          <div className="text-yellow-500 font-semibold text-sm flex items-center gap-2 mb-4">
            <span className="flex gap-2 text-[#A2B3FF] text-xl font-bold">
              <Zap color="#D8AA0B" /> New: React 19 Compiler
            </span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Master Modern React
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Deep dives into React internals, hooks, patterns, and the ecosystem.
            <br />
            Written by core team members and industry experts.
          </p>
          <div className="flex gap-4">
            <Link
              to="/articles"
              className="bg-[#4F39F6] hover:bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-colors"
            >
              Explore Articles <ArrowRight size={18} />
            </Link>
            <Link
              to="/playground"
              className="bg-[#222732] hover:bg-[#2A303C] text-white border border-[#2D3748] px-6 py-2.5 rounded-lg font-medium transition-colors"
            >
              Try Playground
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6">
        {[
          { label: "Articles", count: "50+", icon: FileText },
          { label: "Authors", count: "12", icon: Users },
          { label: "Topics", count: "8", icon: Hash },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-[#080E22] border border-[#222732] rounded-xl p-6 flex flex-col items-center justify-center text-center"
          >
            <stat.icon size={24} className="text-blue-400 mb-2" />
            <div className="text-2xl font-bold text-white mb-1">
              {stat.count}
            </div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Featured Deep Dives */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="">
            <Star color="#D8AA0B" />
          </span>{" "}
          Featured Deep Dives
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredBlogs.map((blog) => (
            <ArticleCard key={blog.id} article={blog} isFeatured={true} />
          ))}
        </div>
      </div>

      {/* Grid for Recent & Code */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="">
              <TrendingUp color="#05D46E" />
            </span>{" "}
            Recently Published
          </h3>
          <div className="space-y-4">
            {recentBlogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-[#080E22] border border-[#222732] rounded-xl p-4 flex gap-4 items-center"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-linear-to-br ${blog.color} shrink-0 flex items-center justify-center`}
                >
                  {/* Simplified icon representation for list view */}
                  <span className="text-white text-xl font-bold">
                    {blog.title.charAt(0)}
                  </span>
                </div>
                <div className="grow">
                  <h4 className="text-white font-semibold text-sm mb-1">
                    {blog.title}
                  </h4>
                  <p className="text-gray-400 text-xs mb-2">{blog.author}</p>
                  <div className="flex gap-2">
                    {blog.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] bg-[#222732] text-gray-400 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <h3 className="text-lg font-bold text-white mb-4">Code Spotlight</h3>
          <div className="h-[calc(100%-2rem)] min-h-[300px]">
            <CodePreview
              code={`// React 19: Automatic Memoization\nfunction ExpensiveComponent({ data }) {\n  // No useMemo needed!\n  // Compiler handles optimization\n  const processed = heavyComputation(data);\n\n  return <View data={processed} />;\n}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
