import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  FaUserCheck,
  FaChalkboardTeacher,
  FaClipboardList,
  FaSchool,
  FaChartLine,
  FaClock,
  FaFacebook,
  FaTwitter,
  FaLinkedin
} from 'react-icons/fa';
import { TypeAnimation } from 'react-type-animation';

const features = [
  {
    icon: <FaUserCheck className="text-4xl text-yellow-400 mx-auto mb-4" />,
    title: "Real-time Tracking",
    desc: "Track attendance instantly and access detailed logs anytime.",
  },
  {
    icon: <FaChalkboardTeacher className="text-4xl text-pink-400 mx-auto mb-4" />,
    title: "Teacher-Friendly",
    desc: "Teachers can easily manage classes, mark attendance, and view reports.",
  },
  {
    icon: <FaClipboardList className="text-4xl text-purple-400 mx-auto mb-4" />,
    title: "Comprehensive Reports",
    desc: "Export or view detailed attendance reports by date, class, or student.",
  },
];

const stats = [
  { icon: <FaSchool className="text-3xl text-yellow-400" />, value: "500+", label: "Schools Trust Us" },
  { icon: <FaChartLine className="text-3xl text-pink-400" />, value: "98%", label: "Process Efficiency" },
  { icon: <FaClock className="text-3xl text-purple-400" />, value: "2x", label: "Faster Attendance" },
];

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white px-8 py-12 font-sans relative overflow-hidden">
      {/* Floating Blobs */}
      <div className="absolute top-0 -left-20 w-72 h-72 bg-pink-500 opacity-30 rounded-full filter blur-3xl animate-pulse z-0" />
      <div className="absolute bottom-10 -right-20 w-72 h-72 bg-purple-600 opacity-30 rounded-full filter blur-3xl animate-pulse z-0" />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="md:w-1/2 space-y-6"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-yellow-300 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              <TypeAnimation
                sequence={[
                  'Welcome to the Online Student Attendance System',
                  2000,
                  'Track • Manage • Succeed',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </h1>
          <p className="text-lg text-gray-300">
            Streamline your attendance process with our modern, secure, and user-friendly platform for students and teachers.
          </p>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: '0px 0px 15px rgba(255,105,180,0.8)' }}
            whileTap={{ scale: 0.95 }}
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-700 transition-all duration-300 text-white py-3 px-8 rounded-full font-semibold shadow-lg"
            onClick={() => navigate('/login')}
          >
            Get Started
          </motion.button>
        </motion.div>

        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          whileHover={{ rotate: 2, scale: 1.02 }}
          className="md:w-1/2 flex justify-center"
        >
          <img
            src="https://as1.ftcdn.net/v2/jpg/02/05/23/26/1000_F_205232638_mD976q54rdsDo3RKOBgqwfE8RalmZeiC.jpg"
            alt="Attendance System"
            className="w-3/4 drop-shadow-2xl rounded-xl"
          />
        </motion.div>
      </div>

      {/* Stats Section */}
      <div className="relative z-10 mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            whileHover={{ 
              scale: 1.1, 
              backgroundColor: 'rgba(255, 255, 255, 0.15)' 
            }}
            className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-md flex flex-col items-center space-y-2"
          >
            {stat.icon}
            <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
            <p className="text-sm text-gray-300">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Features Section */}
      <div className="relative z-10 mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {features.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-md transition"
          >
            {item.icon}
            <h3 className="text-xl font-bold text-white">{item.title}</h3>
            <p className="text-sm text-gray-300 mt-2">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Closing Call-to-Action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 mt-24 text-center"
      >
        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Attendance Process?</h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-6">
          Join hundreds of institutions already using our platform to save time, improve accuracy, and streamline attendance tracking.
        </p>
      </motion.div>

      {/* Footer */}
      <footer className="relative z-10 mt-24 border-t border-white/10 pt-8 pb-4 text-center text-gray-400">
        <div className="flex justify-center gap-6 mb-4">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-white">
            <FaFacebook size={20} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white">
            <FaTwitter size={20} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white">
            <FaLinkedin size={20} />
          </a>
        </div>
        <p className="text-sm">&copy; {new Date().getFullYear()} Online Student Attendance System. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default HeroSection;