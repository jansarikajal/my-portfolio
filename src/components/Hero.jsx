import React from "react";
import { motion } from "framer-motion";
import profilePic from "../assets/kajal.png"; // your image path

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-32 pt-40 mb-[57px] overflow-hidden">
      {/* Profile Image */}
      <motion.div
        className="relative mb-8"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 xl:w-40 xl:h-40 rounded-full  flex items-center justify-center overflow-hidden">
          <img
            src={profilePic}
            alt="Kajal Jansari"
            className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 xl:w-36 xl:h-36 object-cover rounded-full"
          />
        </div>
      </motion.div>

      {/* Heading */}
      <motion.h1
        className="
          font-hiragino font-medium 
          text-[28px] sm:text-[32px] md:text-[48px] lg:text-[54px] xl:text-[64px] 2xl:text-[96px]
          leading-[1.1] tracking-normal
           text-black mb-6 text-center align-middle
        "
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
      >
        I’m Kajal, Sr.Front-End Developer
        {/* <br /> */}
        {/* <span className="block mt-2  font-hiragino font-medium 
           text-[28px] sm:text-[32px] md:text-[48px] lg:text-[54px] xl:text-[64px] 2xl:text-[96px] leading-[1.1] text-black">
          Front-End Developer
        </span> */}
        
      </motion.h1>

      {/* Subtext */}
      <motion.p
        className="
          font-hiragino font-medium
          text-[18px] sm:text-[18px] md:text-[18px] lg:text-[20px] xl:text-[24px] 2xl:text-[24px]
          leading-[1.4] tracking-normal
          text-[#3A3838] text-center align-middle
        "
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
      >
        {/*  max-w-3xl mx-auto */}
        Experienced React Native Developer with 5+ years in building cross-platform apps across domains like automotive, hospitality, education, fitness, insurance, and social networking — delivering seamless UI/UX, API integrations, and payment solutions.
        {/* Skilled in React Native, React.js, Redux, REST APIs, Stripe, and Firebase, creating fast, reliable, and engaging digital experiences. */}
      </motion.p>

      {/* Decorative Line */}
      <motion.div
        className="border-b border-[#696969] mt-10 mx-auto max-w-3xl w-full"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
      ></motion.div>
    </section>
  );
};

export default Hero;
