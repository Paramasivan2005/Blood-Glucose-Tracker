import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, loading } = useAuth();
  return (
    <div>
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 bg-white drop-shadow">
        <Link to={"/"} className="text-2xl font-bold text-purple-600">
          Glucose-Tracker
        </Link>

        {loading ? (
          // Loading Skeleton
          <div className="h-10 w-24 animate-pulse rounded-lg bg-gray-200" />
        ) : isAuthenticated ? (
          <Link
            to="/dashboard"
            className="rounded-lg bg-purple-600 px-5 py-2 text-white transition hover:bg-purple-700"
          >
            Dashboard
          </Link>
        ) : (
          <Link
            to="/login"
            className="rounded-lg bg-purple-600 px-5 py-2 text-white transition hover:bg-purple-700"
          >
            Login
          </Link>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
