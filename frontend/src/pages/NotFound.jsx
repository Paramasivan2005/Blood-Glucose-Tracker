import React from "react";
import { Link } from "react-router-dom";
import { Home, ArrowLeft, Search, Droplets, HeartPulse } from "lucide-react";

const NotFound = () => {
  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-gray-50 px-4 py-5 sm:py-6">
      {/* Background Decorations */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-purple-200/40 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-purple-300/30 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        {/* Logo */}
        <Link to="/" className="mb-5 inline-flex items-center gap-2 sm:mb-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-600 text-white shadow-lg shadow-purple-200 sm:h-10 sm:w-10">
            <Droplets size={22} />
          </div>

          <span className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
            Sweety<span className="text-purple-600">.</span>
          </span>
        </Link>

        {/* Illustration */}
        <div className="relative mx-auto mb-5 flex h-40 w-40 items-center justify-center sm:mb-6 sm:h-52 sm:w-52 md:h-56 md:w-56">
          <div className="absolute inset-3 rounded-full border-2 border-dashed border-purple-200" />

          <div className="absolute inset-8 rounded-full bg-purple-100 sm:inset-9" />

          <div className="relative flex flex-col items-center">
            <HeartPulse
              size={48}
              strokeWidth={1.5}
              className="text-purple-600 sm:h-14 sm:w-14 md:h-16 md:w-16"
            />

            <span className="mt-1 text-5xl font-extrabold tracking-tighter text-purple-600 sm:text-6xl md:text-7xl">
              404
            </span>
          </div>

          <div className="absolute right-2 top-5 rounded-xl bg-white p-2.5 shadow-lg shadow-purple-100 sm:right-4 sm:top-7 sm:p-3">
            <Search size={20} className="text-purple-500 sm:h-6 sm:w-6" />
          </div>

          <div className="absolute bottom-5 left-2 rounded-xl bg-white p-2.5 shadow-lg shadow-purple-100 sm:bottom-7 sm:left-4 sm:p-3">
            <Droplets size={20} className="text-purple-500 sm:h-6 sm:w-6" />
          </div>

          <div className="absolute bottom-9 right-1 h-2.5 w-2.5 rounded-full bg-purple-400 sm:right-2 sm:h-3 sm:w-3" />
          <div className="absolute left-6 top-7 h-2 w-2 rounded-full bg-purple-300 sm:left-8 sm:top-10" />
        </div>

        {/* Content */}
        <div className="space-y-3 sm:space-y-4">
          <span className="inline-block rounded-full bg-purple-100 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-purple-700 sm:px-4 sm:text-xs">
            Page Not Found
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl md:text-4xl">
            Oops! You're off track.
          </h1>

          <p className="mx-auto max-w-md text-xs leading-6 text-gray-500 sm:text-sm sm:leading-7 md:text-base">
            The page you're looking for doesn't exist or may have been moved.
            Let's get you back to tracking your health.
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex w-full flex-col justify-center gap-3 sm:mt-7 sm:w-auto sm:flex-row">
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition duration-200 hover:-translate-y-0.5 hover:bg-purple-700 sm:px-6 sm:py-3.5"
          >
            <Home size={18} />
            Back to Dashboard
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-5 py-3 text-sm font-semibold text-purple-700 transition hover:bg-purple-50 sm:px-6 sm:py-3.5"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        {/* Footer */}
        <p className="mt-6 text-[10px] text-gray-400 sm:mt-8 sm:text-xs">
          © {new Date().getFullYear()} Sweety. Take care of your health.
        </p>
      </div>
    </div>
  );
};

export default NotFound;
