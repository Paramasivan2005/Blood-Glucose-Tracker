
import React from "react";

function Home() {
  return (
    <div className="min-h-screen bg-purple-50">

      

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">

        <span className="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm mb-6">
          Your Personal Health Tracker
        </span>

        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 max-w-3xl leading-tight">
          Track Your Glucose.
          <span className="text-purple-600"> Stay Healthy.</span>
        </h1>

        <p className="text-gray-500 text-lg mt-6 max-w-xl">
          Monitor your blood glucose levels, track your daily
          readings, and understand your health better with Sweety.
        </p>

        <a
          href="/register"
          className="mt-8 bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          Get Started
        </a>

      </section>

      {/* Features */}
      <section className="px-8 py-16 bg-white">

        <h2 className="text-3xl font-bold text-center text-gray-800">
          Why Choose Sweety?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-12">

          <div className="bg-purple-50 p-8 rounded-xl text-center">
            <div className="text-4xl">🩸</div>
            <h3 className="font-bold text-xl mt-4">
              Track Glucose
            </h3>
            <p className="text-gray-500 mt-3">
              Easily record your daily blood glucose readings.
            </p>
          </div>

          <div className="bg-purple-50 p-8 rounded-xl text-center">
            <div className="text-4xl">📊</div>
            <h3 className="font-bold text-xl mt-4">
              View Reports
            </h3>
            <p className="text-gray-500 mt-3">
              Understand your glucose history through reports.
            </p>
          </div>

          <div className="bg-purple-50 p-8 rounded-xl text-center">
            <div className="text-4xl">📅</div>
            <h3 className="font-bold text-xl mt-4">
              Track History
            </h3>
            <p className="text-gray-500 mt-3">
              Keep all your previous readings organized.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-purple-50 text-gray-500">
        © 2026 Sweety. All rights reserved.
      </footer>

    </div>
  );
}

export default Home;
