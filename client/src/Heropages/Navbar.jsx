import { Link } from "react-router-dom";
import React from "react";
import { AnimatePresence, motion } from "framer-motion";

const navVariants = {
  hidden: { y: -50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const Navbar = () => {
  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <motion.nav
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className="flex justify-between items-center px-6 py-4 shadow-md border-b border-white/10 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white z-50"
    >
      <AnimatePresence>
        <motion.h2
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-extrabold tracking-wide bg-gradient-to-r from-purple-400 via-pink-500 to-red-400 bg-clip-text text-transparent drop-shadow-lg"
        >
          Attendance Pro
        </motion.h2>
      </AnimatePresence>

      {/* Nav Links */}
      <div className="flex items-center gap-6">
        <ul className="flex space-x-6 text-sm md:text-base font-medium">
          {navLinks.map((link, idx) => (
            <motion.li
              key={idx}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative group transition-all duration-200"
            >
              <Link to={link.to} className="text-white hover:text-pink-400">
                {link.name}
                <span className="block h-[2px] bg-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* Login Button */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 1 }}
          whileTap={{ scale: 0.95, rotate: -1 }}
        >
          <Link
            to="/login"
            className="px-5 py-2 rounded-full bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
          >
            Login
          </Link>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
