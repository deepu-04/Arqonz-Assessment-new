import React from "react";

const Assessment = () => {
  const points = [
    "Understanding the tools in Figma",
    "Understand the basics of making designs",
    "Designing a mobile application using Figma",
    "Presenting the design flow",
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md ml-0 lg:ml-[3px]">
      <h3 className="text-lg font-bold mb-4">Essence of Assessment</h3>
      <ul className="space-y-3">
        {points.map((point, idx) => (
          <li
            key={idx}
            className="flex items-center gap-3 text-gray-700 text-sm"
          >
            <span className="w-6 h-6 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold">
              ✓
            </span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Assessment;
