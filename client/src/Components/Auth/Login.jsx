import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LoginModernGlass() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  // FIXED: Changed e.target.tname to e.target.name
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(formData.email, formData.password);
      console.log("Login successful, user:", user);

      const role = user.role;
      if (role === "student") navigate("/student/dashboard");
      else if (role === "teacher") navigate("/teacher/dashboard");
      else if (role === "admin") navigate("/admin");
    } catch (err) {
      console.error("Login error:", err);
      
      // Enhanced error handling
      if (err?.response?.status === 400) {
        alert("Invalid email or password format. Please check your credentials.");
      } else if (err?.response?.status === 401) {
        alert("Invalid credentials. Please check your email and password.");
      } else if (err?.code === 'ERR_NETWORK') {
        alert("Cannot connect to server. Please make sure the backend is running on port 5000.");
      } else {
        alert(err?.response?.data?.message || "Login failed. Please check your credentials.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-300 to-purple-400 overflow-hidden relative">
      {/* Background blobs */}
      <div className="absolute w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob top-[-5rem] left-[-5rem]"></div>
      <div className="absolute w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000 bottom-[-5rem] right-[-5rem]"></div>

      {/* Left Illustration */}
      <div className="w-1/2 flex items-center justify-center relative z-10">
        <img src="/images/student.png" alt="Student Illustration" className="w-3/4 animate-float" />
      </div>

      {/* Right Glassmorphic Login Form */}
      <div className="w-1/2 flex items-center justify-center z-10">
        <form
          onSubmit={handleSubmit}
          className="backdrop-blur-lg border p-10 rounded-3xl shadow-xl w-3/4 max-w-md"
          style={{
            backgroundColor: "rgba(255,255,255,0.2)",
            borderColor: "rgba(255,255,255,0.3)",
          }}
        >
          <h2 className="text-3xl font-bold mb-6 text-center text-white">Login</h2>

          {/* Email Input */}
          <div className="mb-4">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-white transition text-white placeholder-gray-300"
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                borderColor: "rgba(255,255,255,0.3)",
              }}
              required
            />
          </div>

          {/* Password Input */}
          <div className="mb-6 relative">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-white transition text-white placeholder-gray-300"
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                borderColor: "rgba(255,255,255,0.3)",
              }}
              required
            />
            <div
              className="absolute right-3 top-3 text-sm hover:underline cursor-pointer text-white opacity-80 hover:opacity-100"
            >
              Forgot?
            </div>
          </div>

          <button
            type="submit"
            className={`w-full py-3 rounded-lg text-white font-semibold shadow-lg transition-all duration-300 ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:scale-105 hover:shadow-xl"
            }`}
            style={{ backgroundImage: "linear-gradient(to right, #3b82f6, #9333ea)" }}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Navigation Links */}
          <p className="mt-6 text-center text-sm text-white opacity-80">
            Admin only?{" "}
            <Link
              to="/register"
              className="font-semibold hover:underline cursor-pointer text-white"
            >
              Create Admin Account
            </Link>
          </p>
          <p className="mt-2 text-center text-xs text-white opacity-60">
            Students & Teachers: Contact your administrator for account creation
          </p>
        </form>
      </div>

      {/* CSS Animations */}
      <style>
        {`
          .animate-float {
            animation: float 4s ease-in-out infinite;
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }
          .animate-blob {
            animation: blob 7s infinite;
          }
          .animation-delay-2000 {
            animation-delay: 2s;
          }
          @keyframes blob {
            0%, 100% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
          }
        `}
      </style>
    </div>
  );
}