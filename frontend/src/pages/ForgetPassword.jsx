
import React from "react";
import { Link } from "react-router-dom";

const ForgetPassword = () => {
  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center px-4">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

        <Link to="/" className="text-2xl font-bold text-purple-600">
          Sweety.
        </Link>

        <div className="mt-8">
          <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-2xl">
            🔐
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mt-6">
            Forgot Password?
          </h2>

          <p className="text-gray-500 mt-3 leading-6">
            Don't worry! Enter your registered email address
            and we'll help you reset your password.
          </p>
        </div>

        <form className="mt-8 space-y-5">

          <div>
            <label className="block text-sm font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your registered email"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Send OTP
          </button>

        </form>

        <div className="text-center mt-7">
          <Link
            to="/login"
            className="text-purple-600 font-semibold hover:underline"
          >
            ← Back to Login
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ForgetPassword;
