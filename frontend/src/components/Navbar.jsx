import React from "react";

const Navbar = () => {
  return (
    <div>
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 bg-white drop-shadow">
        <h1 className="text-2xl font-bold text-purple-600">Glucose-Tracker</h1>

        <a
          href="/login"
          className="bg-purple-600 text-white px-5 py-2 rounded-lg"
        >
          Login
        </a>
      </nav>
    </div>
  );
};

export default Navbar;
