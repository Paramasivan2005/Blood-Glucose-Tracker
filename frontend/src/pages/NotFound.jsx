import React from "react";
import { Link } from "react-router-dom";
import { Home, ArrowLeft, Search, Droplets, HeartPulse } from "lucide-react";

const NotFound = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-50 px-4 py-12">
      {/* Background Decorations */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-purple-200/40 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-purple-300/30 blur-3xl" />

      <div className="relative mx-auto w-full max-w-2xl text-center">
        {/* Logo */}
        <Link to="/" className="mb-12 inline-flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white shadow-lg shadow-purple-200">
            <Droplets size={23} />
          </div>

          <span className="text-2xl font-bold tracking-tight text-gray-900">
            Sweety<span className="text-purple-600">.</span>
          </span>
        </Link>

        {/* Illustration */}
        <div className="relative mx-auto mb-8 flex h-64 w-64 items-center justify-center">
          <div className="absolute inset-4 rounded-full border-2 border-dashed border-purple-200" />

          <div className="absolute inset-10 rounded-full bg-purple-100" />

          <div className="relative flex flex-col items-center">
            <HeartPulse
              size={65}
              strokeWidth={1.5}
              className="text-purple-600"
            />

            <span className="mt-2 text-7xl font-extrabold tracking-tighter text-purple-600">
              404
            </span>
          </div>

          <div className="absolute right-5 top-8 rounded-xl bg-white p-3 shadow-lg shadow-purple-100">
            <Search size={23} className="text-purple-500" />
          </div>

          <div className="absolute bottom-8 left-5 rounded-xl bg-white p-3 shadow-lg shadow-purple-100">
            <Droplets size={23} className="text-purple-500" />
          </div>

          <div className="absolute right-3 bottom-14 h-3 w-3 rounded-full bg-purple-400" />
          <div className="absolute left-8 top-12 h-2 w-2 rounded-full bg-purple-300" />
        </div>

        {/* Content */}
        <div className="space-y-4">
          <span className="inline-block rounded-full bg-purple-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-purple-700">
            Page Not Found
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Oops! You're off track.
          </h1>

          <p className="mx-auto max-w-md text-sm leading-7 text-gray-500 sm:text-base">
            The page you're looking for doesn't exist or may have been moved.
            Let's get you back to tracking your health.
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition duration-200 hover:-translate-y-0.5 hover:bg-purple-700"
          >
            <Home size={18} />
            Back to Dashboard
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-6 py-3.5 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        {/* Footer */}
        <p className="mt-12 text-xs text-gray-400">
          © {new Date().getFullYear()} Sweety. Take care of your health.
        </p>
      </div>
    </div>
  );
};

export default NotFound;
