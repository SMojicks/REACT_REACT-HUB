import React from "react";
import { Download } from "lucide-react";
import CodePreview from "../components/CodePreview";

const Playground = () => {
  return (
    <div className="min-h-[calc(100vh-8rem)] lg:h-[calc(100vh-8rem)] flex flex-col pb-8">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            React Playground
          </h2>
          <p className="text-gray-400 text-sm">
            Experiment with React code in real-time
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#13161F] border border-[#222732] rounded-lg text-sm text-gray-300 hover:text-white hover:bg-[#1A202C] transition-colors">
          <Download size={16} /> Export
        </button>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-0">
        {/* Editor Side */}
        <div className="flex flex-col gap-4">
          <div className="flex-1">
            <CodePreview
              title="App.jsx"
              code={`export default function App() {\n  return (\n    <div className="p-4 text-center">\n      <h1 className="text-xl font-bold">Hello React</h1>\n    </div>\n  );\n}`}
            />
          </div>
          <button className="w-full py-3 bg-[#10B981] hover:bg-emerald-600 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors">
            <span className="text-lg">▷</span> Run Code
          </button>
        </div>

        {/* Preview Side */}
        <div className="bg-white rounded-xl flex items-center justify-center border border-gray-200 min-h-[300px] lg:min-h-0">
          {/* Mockup browser frame inside the preview */}
          <div className="w-full h-full flex flex-col">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 bg-gray-50/50 rounded-t-xl">
              <div className="text-xs font-medium  text-gray-500 mr-auto">
                Preview
              </div>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center text-gray-400 text-sm bg-white rounded-b-xl">
              Click "Run Code" to see the output
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="text-sm text-gray-500 mb-3">Quick Templates</h4>
        <div className="flex gap-3">
          {[
            "useState Counter",
            "useEffect Fetch",
            "Custom Hook",
            "Context Provider",
          ].map((t) => (
            <button
              key={t}
              className="px-4 py-2 bg-[#13161F] border border-[#222732] rounded-lg text-sm text-gray-400 hover:text-white hover:bg-[#1A202C] transition-colors"
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Playground;
