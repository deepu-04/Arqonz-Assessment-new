import React, { useState } from "react";
import TaskCard from "./TaskCard";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const exploreTasks = [
  { id: 1, image: "https://picsum.photos/400/200?random=1", title: "Website Redesign", role: "UI/UX Designer", progress: 60, time: "3 days left" },
  { id: 2, image: "https://picsum.photos/400/200?random=2", title: "Backend API Setup", role: "Backend Developer", progress: 40, time: "5 days left" },
  { id: 3, image: "https://picsum.photos/400/200?random=3", title: "Marketing Campaign", role: "Marketing Manager", progress: 80, time: "1 week left" },
  { id: 4, image: "https://picsum.photos/400/200?random=4", title: "Mobile App Design", role: "App Designer", progress: 25, time: "2 weeks left" },
  { id: 5, image: "https://picsum.photos/400/200?random=5", title: "SEO Optimization", role: "SEO Specialist", progress: 55, time: "4 days left" },
  { id: 6, image: "https://picsum.photos/400/200?random=6", title: "Social Media Campaign", role: "Marketing Manager", progress: 70, time: "5 days left" },
];

const newTasks = [
  { id: 7, image: "https://picsum.photos/400/200?random=7", title: "UI Kit Design", role: "UI Designer", progress: 50, time: "6 days left" },
  { id: 8, image: "https://picsum.photos/400/200?random=8", title: "Data Migration", role: "Data Engineer", progress: 30, time: "1 week left" },
  { id: 9, image: "https://picsum.photos/400/200?random=9", title: "Product Launch", role: "Project Manager", progress: 70, time: "10 days left" },
  { id: 10, image: "https://picsum.photos/400/200?random=10", title: "AI Integration", role: "ML Engineer", progress: 20, time: "3 weeks left" },
];

const Dashboard = () => {
  const [startIndex, setStartIndex] = useState(0);
  const cardsPerPage = 4;

  const handlePrev = () =>
    setStartIndex((prev) => Math.max(prev - cardsPerPage, 0));

  const handleNext = () =>
    setStartIndex((prev) =>
      Math.min(prev + cardsPerPage, exploreTasks.length - cardsPerPage)
    );

  return (
    <main className="pt-[var(--app-header-height)] bg-gray-50 min-h-screen px-4 sm:px-6 lg:px-12">
      
      {/* Explore Tasks Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 ml-0 lg:ml-[205px] gap-3">
        <h2 className="text-2xl font-bold text-gray-900">Explore Tasks</h2>
        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            disabled={startIndex === 0}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg border bg-white hover:bg-gray-100 transition ${
              startIndex === 0 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <FiChevronLeft />
            Prev
          </button>
          <button
            onClick={handleNext}
            disabled={startIndex + cardsPerPage >= exploreTasks.length}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg border bg-white hover:bg-gray-100 transition ${
              startIndex + cardsPerPage >= exploreTasks.length
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
          >
            Next
            <FiChevronRight />
          </button>
        </div>
      </div>

      {/* Explore Tasks Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ml-0 lg:ml-[205px] mb-12">
        {exploreTasks
          .slice(startIndex, startIndex + cardsPerPage)
          .map((task) => (
            <Link key={task.id} to={`/task/${task.id}`}>
              <TaskCard {...task} />
            </Link>
          ))}
      </div>

      {/* New Tasks Section */}
      <div className="ml-0 lg:ml-[205px] mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">New Tasks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {newTasks.map((task) => (
            <Link key={task.id} to={`/task/${task.id}`}>
              <TaskCard {...task} />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
