import React from "react";

const TaskCard = ({ image, title, role, progress, time }) => {
  return (
    <div className="bg-white shadow-md hover:shadow-xl transition rounded-2xl p-4 w-full">
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="rounded-xl mb-3 h-36 w-full object-cover"
      />

      {/* Title & Role */}
      <h3 className="text-base font-semibold truncate">{title}</h3>
      <p className="text-sm text-gray-500">{role}</p>

      {/* Progress Bar */}
      <div className="mt-3">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="text-xs text-gray-500 mt-1">{time}</div>
      </div>
    </div>
  );
};

export default TaskCard;
