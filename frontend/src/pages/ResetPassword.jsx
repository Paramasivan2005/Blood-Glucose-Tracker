import React, { useState } from "react";
import { Link } from "react-router-dom";

const ResetPassword = () => {
  const [otp, setOtp] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleVerify = (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP");
      return;
    }

    // Frontend demo only - connect backend OTP verification here
    alert("OTP verification API needs to be connected");
  };

  const handleResetPassword = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Connect your reset password API here");
  };

  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center px-4 py-10">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
        <Link to="/" className="text-2xl font-bold text-purple-600">
          Sweety.
        </Link>

        <h2 className="text-3xl font-bold text-gray-800 mt-8">
          Reset Password
        </h2>

        <p className="text-gray-500 mt-2">
          Verify your OTP to create a new password.
        </p>

        {/* OTP Verification */}
        {!isVerified && (
          <form onSubmit={handleVerify} className="mt-8 space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">
                Enter OTP
              </label>

              <input
                type="text"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                required
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500 tracking-widest"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
            >
              Verify OTP
            </button>
          </form>
        )}

        {/* New Password Form */}
        {isVerified && (
          <form onSubmit={handleResetPassword} className="mt-8 space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">
                New Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                minLength={8}
                required
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                minLength={8}
                required
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
            >
              Reset Password
            </button>
          </form>
        )}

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

export default ResetPassword;
