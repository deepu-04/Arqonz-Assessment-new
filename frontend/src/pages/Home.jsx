import React from "react";

function Home() {
  return (
    <section className="text-center mt-10">
      <h2 className="text-3xl font-bold text-blue-600">Welcome to MERN Task App</h2>
      <p className="mt-4 text-gray-700">Manage your tasks easily with React + Express + MongoDB.</p>
      <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
        Get Started
      </button>
    </section>
  );
}

export default Home;
