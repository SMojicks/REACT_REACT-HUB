import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Zap,
  Anchor,
  Server,
  Sparkles,
  UserCheck,
  GitBranch,
  Palette,
  Smartphone,
} from "lucide-react";
import CodePreview from "../components/CodePreview";
import TopicPill from "../components/TopicPill";
import blogs from "../data/reactBlogs.json";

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

const ArticleDetail = () => {
  const { id } = useParams();

  // Find the matching article based on the URL ID
  const article = blogs.find((b) => b.id === parseInt(id));

  // If someone types an invalid ID in the URL, redirect them back to articles
  if (!article) {
    return <Navigate to="/articles" replace />;
  }

  const IconComponent = IconMap[article.icon] || Zap;

  // Format the date (e.g., "2026-04-09" to "Apr 9, 2026")
  const formattedDate = new Date(article.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="max-w-4xl mx-auto pb-20 pt-4">
      {/* Back Button */}
      <Link
        to="/articles"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8 bg-[#13161F] border border-[#222732] px-4 py-2 rounded-lg"
      >
        <ArrowLeft size={16} /> Back to Articles
      </Link>

      <article className="space-y-8">
        {/* Article Header */}
        <header className="space-y-6">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${article.color} flex items-center justify-center shadow-lg`}
            >
              <IconComponent size={24} className="text-white" />
            </div>
            <div className="flex gap-2">
              <span className="text-xs uppercase font-bold tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
                {article.category}
              </span>
              <span className="text-xs uppercase font-bold tracking-wider text-gray-400 bg-[#222732] px-3 py-1 rounded-full">
                {article.difficulty}
              </span>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            {article.title}
          </h1>

          {/* Author & Meta Data */}
          <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[#222732]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 flex items-center justify-center text-sm font-bold text-white border-2 border-[#181C25] shadow-sm">
                {article.author.charAt(0)}
              </div>
              <div>
                <div className="text-sm font-medium text-white">
                  {article.author}
                </div>
                <div className="text-xs text-gray-500">{article.role}</div>
              </div>
            </div>

            <div className="h-8 w-px bg-[#222732] hidden md:block"></div>

            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-1.5">
                <Calendar size={16} />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={16} />
                <span>{article.readTime} read</span>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Concept: The Code Snippet */}
        <div className="h-80 min-h-[320px] shadow-2xl rounded-xl overflow-hidden border border-[#222732]">
          <CodePreview
            code={article.codeSnippet}
            title={`${article.category.toLowerCase().replace(" ", "-")}-example.jsx`}
          />
        </div>

        {/* Article Body Placeholder */}
        <div className="prose prose-invert max-w-none pt-4">
          <p className="text-xl text-gray-300 leading-relaxed font-medium">
            {article.excerpt}
          </p>

          <p className="text-gray-400 leading-relaxed mt-6">
            In modern React development, understanding the underlying mechanics
            of how components render and commit to the DOM is crucial for
            building highly performant applications. This deep dive explores the
            core concepts that power the framework, bridging the gap between
            high-level APIs and low-level execution.
          </p>

          <h3 className="text-2xl font-bold text-white mt-10 mb-4">
            Core Concepts to Master
          </h3>
          <p className="text-gray-400 leading-relaxed mb-6">
            As applications grow in complexity, developers must leverage
            advanced patterns to maintain a smooth user experience. Whether it's
            managing complex state, optimizing re-renders, or handling side
            effects gracefully, the tools provided by the React ecosystem are
            designed to scale.
          </p>

          <div className="bg-[#13161F] border border-[#222732] rounded-xl p-6 my-8 border-l-4 border-l-blue-500">
            <p className="text-gray-300 italic mb-0">
              "The key to mastering React isn't just knowing the hooks, but
              understanding the lifecycle and reconciliation process that makes
              those hooks necessary in the first place."
            </p>
          </div>
        </div>

        {/* Footer Tags */}
        <div className="pt-10 pb-4 border-t border-[#222732] mt-12">
          <h4 className="text-sm font-bold text-white mb-4">Tags</h4>
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <TopicPill key={tag} label={tag} active={false} />
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

export default ArticleDetail;
