import React, { useState } from "react";
import axios from "../api";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaLock } from "react-icons/fa";
import { Link } from "react-router-dom";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email");
      return;
    }

    try {
      await axios.post("/auth/forgot-password", { email });
      setMessage("Password reset OTP has been sent to your email ✅");
      setIsOtpSent(true);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong sending OTP");
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!otp.trim() || !newPassword.trim()) {
      setError("Both OTP and New Password are required");
      return;
    }

    try {
      await axios.post("/auth/reset-password", { email, otp, newPassword });
      setMessage("Password successfully reset! You can now log in.");
      setIsOtpSent(false);
      setEmail("");
      setOtp("");
      setNewPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong resetting password");
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1C3D] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8"
      >
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-[#0B1C3D]/10 rounded-2xl flex items-center justify-center transition-all duration-300 hover:bg-[#0B1C3D]20">
            <FaLock className="text-[#0B1C3D] text-2xl transition-all duration-300 hover:scale-110" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-[#0B1C3D] text-center mb-2">
          Forgot Password?
        </h1>
        <p className="text-gray-500 text-center mb-8 text-sm">
          {!isOtpSent ? "Enter your email to receive an OTP" : "Enter the OTP and your new password"}
        </p>

        <form onSubmit={!isOtpSent ? handleSendOtp : handleResetPassword} className="space-y-6">
          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-[#0B1C3D] mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              disabled={isOtpSent}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full h-12 px-4 rounded-xl border border-gray-300  focus:border-[#0B1C3D] focus:ring-2 focus:ring-[#0B1C3D]/20  outline-none transition-all duration-300 disabled:bg-gray-100"
            />
          </div>

          {isOtpSent && (
            <>
              <div>
                <label className="block text-sm font-medium text-[#0B1C3D] mb-2">
                  OTP
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  className="w-full h-12 px-4 rounded-xl border border-gray-300  focus:border-[#0B1C3D] focus:ring-2 focus:ring-[#0B1C3D]/20  outline-none transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0B1C3D] mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full h-12 px-4 rounded-xl border border-gray-300  focus:border-[#0B1C3D] focus:ring-2 focus:ring-[#0B1C3D]/20  outline-none transition-all duration-300"
                />
              </div>
            </>
          )}

          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          {message && <p className="text-green-600 text-sm mt-2">{message}</p>}

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full h-12 rounded-xl bg-[#0B1C3D] text-white font-semibold shadow-lg  hover:bg-[#08142B] hover:shadow-2xl  transition-all duration-300"
          >
            {!isOtpSent ? "Send OTP" : "Reset Password"}
          </motion.button>
        </form>

        {/* Back to Sign In */}
        <div className="text-center mt-6 text-sm text-gray-600">
          Remember your password?{" "}
          <Link
            to="/signin"
            className="text-[#0B1C3D] font-semibold hover:text-[#08142B] hover:underline transition-all duration-300"
          >
            Back to Sign In
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;
