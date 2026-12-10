
import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center px-4">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

        <Link to="/" className="text-2xl font-bold text-purple-600">
          Sweety.
        </Link>

        <h2 className="text-3xl font-bold text-gray-800 mt-8">
          Welcome Back!
        </h2>

        <p className="text-gray-500 mt-2">
          Login to continue tracking your health.
        </p>

        <form className="mt-8 space-y-5">

          <div>
            <label className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500"
            />
          </div>

          <div className="text-right">
            <Link to="/forget-password" className="text-sm text-purple-600 hover:underline">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Login
          </button>

        </form>

        <p className="text-center text-gray-500 mt-7">
          Don't have an account?{" "}
          <Link to="/signup" className="text-purple-600 font-semibold">
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
