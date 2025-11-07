import React from 'react';
import { motion } from 'framer-motion';
import { FaUserCheck, FaLaptopCode, FaLock, FaBullseye, FaEye } from 'react-icons/fa';

const About = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white px-6 py-12 overflow-hidden">
      
      {/* Floating Background Shapes */}
      <div className="absolute top-10 -left-20 w-72 h-72 bg-pink-500 opacity-20 rounded-full filter blur-3xl animate-pulse" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-600 opacity-20 rounded-full filter blur-3xl animate-pulse" />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        
        {/* About Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-pink-400 via-yellow-300 to-purple-400 bg-clip-text text-transparent"
        >
          About Us
        </motion.h1>

        {/* Intro Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg mb-10 text-gray-300 max-w-3xl mx-auto"
        >
          We provide a <span className="text-pink-300 font-semibold">smart</span> and <span className="text-blue-300 font-semibold">reliable</span> student attendance system designed to make academic tracking <span className="text-yellow-300 font-semibold">seamless</span> and <span className="text-green-300 font-semibold">efficient</span>.
        </motion.p>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 text-left">
          {[
            {
              icon: <FaUserCheck className="text-4xl text-cyan-300 mb-3" />,
              title: "Real-time Tracking",
              desc: "Monitor attendance live with instant updates and accurate reports."
            },
            {
              icon: <FaLaptopCode className="text-4xl text-amber-300 mb-3" />,
              title: "User-Friendly Interface",
              desc: "Simple, clean, and responsive design for teachers, admins, and students."
            },
            {
              icon: <FaLock className="text-4xl text-green-300 mb-3" />,
              title: "Secure & Reliable",
              desc: "Data is encrypted and backed up to ensure safety and reliability."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl shadow-md transition cursor-pointer"
            >
              {item.icon}
              <h2 className="text-2xl font-semibold mb-2">{item.title}</h2>
              <p className="text-gray-300">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16"
        >
          <h2 className="text-3xl font-bold mb-4 text-fuchsia-400 flex items-center justify-center gap-2">
            <FaBullseye /> Our Mission
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            To digitize and simplify academic attendance for schools, colleges, and universities by offering a secure, flexible, and intelligent platform that empowers educators to focus on teaching, not paperwork.
          </p>
        </motion.div>

        {/* Vision Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-12"
        >
          <h2 className="text-3xl font-bold mb-4 text-indigo-300 flex items-center justify-center gap-2">
            <FaEye /> Our Vision
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            To be the leading provider of digital attendance solutions across educational institutions worldwide, setting the standard for accuracy, usability, and innovation.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
