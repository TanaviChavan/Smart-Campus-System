import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaLinkedinIn, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white px-6 py-12 overflow-hidden">

      {/* Floating Background Shapes */}
      <div className="absolute top-10 -left-20 w-72 h-72 bg-pink-500 opacity-20 rounded-full filter blur-3xl animate-pulse" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-600 opacity-20 rounded-full filter blur-3xl animate-pulse" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-center mb-6 bg-gradient-to-r from-pink-400 via-yellow-300 to-purple-400 bg-clip-text text-transparent"
        >
          Contact Us
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg text-center mb-12 text-gray-300"
        >
          We’d love to hear from you! Fill out the form below or connect with us directly.
        </motion.p>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-10">
          
          {/* Contact Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-white/10 backdrop-blur-sm p-6 rounded-xl shadow-md"
          >
            <h2 className="text-2xl font-semibold mb-6">Our Contact Details</h2>
            <div className="space-y-4 text-gray-300">
              <p className="flex items-center gap-3">
                <FaEnvelope className="text-pink-400" /> support@attendanceapp.com
              </p>
              <p className="flex items-center gap-3">
                <FaPhoneAlt className="text-green-400" /> +91 98765 *****
              </p>
              <p className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-yellow-400" /> Pune, Maharashtra, India
              </p>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              <a href="#" className="p-3 bg-pink-500 rounded-full hover:scale-110 transition"><FaFacebookF /></a>
              <a href="#" className="p-3 bg-blue-500 rounded-full hover:scale-110 transition"><FaTwitter /></a>
              <a href="#" className="p-3 bg-indigo-500 rounded-full hover:scale-110 transition"><FaLinkedinIn /></a>
            </div>
          </motion.div>

          {/* Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="bg-white/10 backdrop-blur-sm p-6 rounded-xl shadow-md"
          >
            <h2 className="text-2xl font-semibold mb-6">Send a Message</h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded bg-white/20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 rounded bg-white/20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
              <textarea
                placeholder="Your Message"
                rows="4"
                className="w-full p-3 rounded bg-white/20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
              ></textarea>
              <button
                type="submit"
                className="flex items-center gap-2 bg-pink-600 hover:bg-pink-500 px-6 py-2 rounded font-semibold transition"
              >
                <FaPaperPlane /> Send
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
