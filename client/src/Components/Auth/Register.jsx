import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin", // Default to admin since only admins can register
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await register(formData);

      // Only admin registration is allowed, so always navigate to admin panel
      navigate("/admin");
    } catch (err) {
      console.error("Registration error:", err);
      
      // Better error handling for network issues
      if (err?.code === 'ERR_NETWORK' || err?.message?.includes('CONNECTION_REFUSED')) {
        alert('Cannot connect to server. Please make sure the backend is running on port 5000.');
      } else {
        alert(err?.response?.data?.message || "Registration failed. Try again!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800/80 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-96 max-w-full mx-4 border border-gray-700"
      >
        <h2 className="text-3xl font-extrabold text-white text-center mb-2">
          Admin Registration
        </h2>
        <p className="text-gray-400 text-center mb-6 text-sm">
          Create a new administrator account
        </p>

        {["name", "email", "password"].map((field) => (
          <input
            key={field}
            type={field === "password" ? "password" : "text"}
            name={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={formData[field]}
            onChange={handleChange}
            className="w-full p-3 mb-4 rounded-xl bg-gray-700/80 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition border border-gray-600"
            required
            minLength={field === "password" ? 6 : 1}
          />
        ))}

        {/* Role is fixed as admin - no selector needed */}
        <div className="mb-6 p-3 rounded-xl bg-gray-700/60 text-center text-gray-300 border border-gray-600">
          <span className="font-medium">Role: Admin</span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl text-white font-semibold shadow-lg transition duration-300 ease-in-out transform ${
            loading ? "opacity-70 cursor-not-allowed" : "hover:scale-105"
          }`}
        >
          {loading ? "Registering..." : "Register Admin"}
        </button>

        <p className="text-gray-400 text-center mt-4 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-400 cursor-pointer hover:underline hover:text-blue-300"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}