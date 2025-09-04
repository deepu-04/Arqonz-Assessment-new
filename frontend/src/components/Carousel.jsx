import React, { useState } from "react";
import TaskCard from "./TaskCard";

const Cursole = ({ title, tasks }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCards = 4; // show 4 cards per row

  const next = () => {
    if (currentIndex + visibleCards < tasks.length) {
      setCurrentIndex((prev) => prev + visibleCards);
    }
  };

  const prev = () => {
    if (currentIndex - visibleCards >= 0) {
      setCurrentIndex((prev) => prev - visibleCards);
    }
  };

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <div className="flex gap-2">
          <button
            onClick={prev}
            disabled={currentIndex === 0}
            className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Prev
          </button>
          <button
            onClick={next}
            disabled={currentIndex + visibleCards >= tasks.length}
            className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {tasks.slice(currentIndex, currentIndex + visibleCards).map((task, idx) => (
          <TaskCard key={idx} {...task} />
        ))}
      </div>
    </section>
  );
};

export default Cursole;
