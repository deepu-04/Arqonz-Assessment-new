import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Assessment from "./Assessment";

const tasks = [
  {
    id: 1,
    image: "https://picsum.photos/800/400?random=1",
    title: "Website Redesign",
    role: "UI/UX Designer",
  },
  {
    id: 2,
    image: "https://picsum.photos/800/400?random=2",
    title: "Backend API Setup",
    role: "Backend Developer",
  },
];

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find((t) => t.id === parseInt(id));
  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState(false);

  if (!task) return <p className="p-6">Task not found</p>;

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async () => {
    if (!file) return alert("Please select a file");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", task.title);
    formData.append("role", task.role);

    try {
      const res = await fetch("http://localhost:5000/api/tasks/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Upload failed");

      // Show success popup
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert("❌ Upload failed: " + err.message);
    }
  };

  return (
    <div className="relative pt-[var(--app-header-height)] p-4 sm:p-6 bg-gray-50 min-h-screen">
      {/* Animated Success Popup */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-6 right-6 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg z-50"
          >
            ✅ File uploaded successfully!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back Button */}
      <div className="max-w-6xl mx-auto mb-4">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium"
        >
          ← Back
        </button>
      </div>

      {/* Top section: Image (left) + File Upload (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6 max-w-6xl mx-auto">
        {/* Image */}
        <div className="lg:col-span-2 rounded-xl overflow-hidden shadow bg-gray-100 flex justify-center">
          <img
            src={task.image}
            alt={task.title}
            className="w-full h-64 sm:h-80 object-cover"
          />
        </div>

        {/* File Upload */}
        <div className="bg-white p-6 rounded-xl shadow h-fit">
          <h3 className="text-lg font-bold mb-3">File Task</h3>

          <div className="border-2 border-dashed rounded-xl h-32 sm:h-40 flex flex-col items-center justify-center text-gray-400">
            <input
              type="file"
              onChange={handleFileChange}
              className="cursor-pointer text-sm"
            />
            {file && (
              <p className="mt-2 text-xs text-gray-600">
                Selected: {file.name}
              </p>
            )}
          </div>

          <button
            onClick={handleSubmit}
            className="mt-4 w-full bg-blue-600 text-white rounded-lg py-2"
          >
            Submit
          </button>
        </div>
      </div>

      {/* Bottom section: Description + Assessment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {/* Left (Description + Assessment) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold">{task.title}</h2>
            <p className="text-gray-600 text-sm">{task.role}</p>
            <p className="mt-3 text-gray-700 text-sm">
              Follow the video tutorial above. Understand how to use each tool
              in the Figma application. Also learn how to make a good and
              correct design. Starting from spacing, typography, content, and
              many other design hierarchies.
            </p>
          </div>

          {/* Assessment */}
          <Assessment />
        </div>
      </div>
    </div>
  );
}
