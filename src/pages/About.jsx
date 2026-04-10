import React from "react";
import { Mail, MapPin, Calendar } from "lucide-react";

const About = () => {
  const contributors = [
    {
      name: "Dan Abramov",
      role: "React Core",
      color: "from-orange-500 to-red-500",
      initial: "D",
    },
    {
      name: "Sophie Alpert",
      role: "Engineering",
      color: "from-pink-500 to-purple-500",
      initial: "S",
    },
    {
      name: "Sebastian M",
      role: "Architecture",
      color: "from-blue-500 to-cyan-500",
      initial: "S",
    },
    {
      name: "Andrew Clark",
      role: "Core Team",
      color: "from-green-500 to-emerald-500",
      initial: "A",
    },
  ];

  return (
    <div className="max-w-4xl space-y-12 pb-12">
      {/* Header Profile */}
      <div className="flex items-center gap-6">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-4xl font-bold text-white shadow-lg">
          R
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">ReactHub</h2>
          <p className="text-gray-400">Advanced React Learning Platform</p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Articles", count: "50+" },
          { label: "Contributors", count: "12" },
          { label: "Readers", count: "10K" },
          { label: "Since", count: "2024" },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-[#080E22] border border-[#222732] rounded-2xl p-6 text-center"
          >
            <div className="text-2xl font-bold text-white mb-1">
              {stat.count}
            </div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* About Text */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">About</h3>
        <p className="text-gray-400 leading-relaxed mb-4">
          ReactHub is a curated platform for learning advanced React concepts.
          We collaborate with React core team members and industry experts to
          bring you in-depth tutorials, real-world patterns, and insider
          knowledge about the React ecosystem.
        </p>
        <p className="text-gray-400 leading-relaxed">
          Whether you're mastering hooks, exploring concurrent features, or
          building production applications, our content is designed to
          accelerate your journey from intermediate to expert React developer.
        </p>
      </div>

      {/* Contributors */}
      <div>
        <h3 className="text-xl font-bold text-white mb-6">Contributors</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {contributors.map((c, i) => (
            <div
              key={i}
              className="bg-[#080E22] border border-[#222732] rounded-2xl p-6 flex flex-col items-center text-center"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-xl font-bold text-white mb-4`}
              >
                {c.initial}
              </div>
              <h4 className="text-white font-semibold text-sm mb-1">
                {c.name}
              </h4>
              <p className="text-gray-500 text-xs">{c.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Card */}
      <div className="bg-gradient-to-r from-[#241744] to-[#1A153A] border border-purple-500/20 rounded-2xl p-8">
        <h3 className="text-xl font-bold text-white mb-6">Get in Touch</h3>
        <div className="grid grid-cols-2 gap-y-6">
          <div className="flex items-center gap-3 text-gray-300">
            <Mail className="text-purple-400" size={20} />
            <span className="text-sm">hello@reacthub.dev</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <MapPin className="text-purple-400" size={20} />
            <span className="text-sm">San Francisco, CA</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <Calendar className="text-purple-400" size={20} />
            <span className="text-sm">Mon-Fri, 9am-6pm PST</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
