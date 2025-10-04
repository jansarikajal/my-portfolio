import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="hero" className="h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900 text-center">
      <motion.h1
        className="text-5xl font-bold mb-4 text-gray-900 dark:text-white"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Hello, I'm Kajal Jansari
      </motion.h1>

      <motion.p
        className="text-xl mb-6 text-gray-700 dark:text-gray-300"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        Frontend Developer | React Enthusiast
      </motion.p>

      <motion.a
        href="#projects"
        className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        View My Work
      </motion.a>
    </section>
  );
};

export default Hero;
