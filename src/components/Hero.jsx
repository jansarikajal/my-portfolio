// import React from "react";
// import { motion } from "framer-motion";

// const Hero = () => {
//   return (
//     <section id="hero" className="h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900 text-center">
//       <motion.h1
//         className="text-5xl font-kanit mb-4 text-gray-900 dark:text-white"
//         initial={{ y: -50, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 1 }}
//       >
//         Hello, I'm Kajal Jansari
//       </motion.h1>

//       <motion.p
//         className="text-xl mb-6 font-poppins text-gray-700 dark:text-gray-300"
//         initial={{ y: 50, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 1, delay: 0.5 }}
//       >
//         Frontend Developer | React Enthusiast
//       </motion.p>

//       <motion.a
//         href="#projects"
//         className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600"
//         initial={{ scale: 0 }}
//         animate={{ scale: 1 }}
//         transition={{ duration: 0.5, delay: 1 }}
//       >
//         View My Work
//       </motion.a>
//     </section>
//   );
// };

// export default Hero;


// import React from "react";
// import profilePic from "../assets/kajal.png"; // <-- replace with your actual image path

// const Hero = () => {
//   return (
//     <section className="flex flex-col items-center justify-center min-h-screen bg-[#EAF2FA] text-center px-4">
//       {/* Profile Image */}
//       <div className="relative mb-8">
//         <div className="w-40 h-40 rounded-full flex items-center justify-center overflow-hidden shadow-lg">
//           <img
//             src={profilePic}
//             alt="Kajal Jansari"
//             className="w-36 h-36 object-cover rounded-full"
//           />
//         </div>
//       </div>

//       {/* Headline */}
//       <h1 className="text-4xl sm:text-5xl font-kanit font-semibold text-gray-900 mb-4 leading-snug">
//         I'm Kajal, and I am a senior <br />
//         <span className="block mt-2 text-5xl sm:text-6xl font-bold text-black">
//           Front-End Developer
//         </span>
//       </h1>

//       {/* Subtext */}
//       <p className="max-w-xl text-gray-600 font-poppins text-base sm:text-lg">
//         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lectus etiam
//         malesuada nunc lacus velit vitae egestas in.
//       </p>
//       {/* Decorative Line */}
//       <div className="w-100 h-[2px] bg-gray-300 mt-8 mb-8"></div>
//     </section>
//   );
// };

// export default Hero;



// import React from "react";
// import { motion } from "framer-motion";
// import profilePic from "../assets/kajal.png"; // replace with your actual image path

// const Hero = () => {
//   return (
//     <section className="flex flex-col items-center justify-center min-h-screen bg-[#EAF2FA] text-center px-4 overflow-hidden">
//       {/* Floating Profile Image */}
//       <motion.div
//         className="relative mb-8"
//         initial={{ opacity: 0, y: -40 }}
//         animate={{
//           opacity: 1,
//           y: [0, -10, 0], // floating motion
//         }}
//         transition={{
//           duration: 2.5,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//       >
//         <motion.div
//           className="w-40 h-40 rounded-full bg-yellow-400 flex items-center justify-center overflow-hidden shadow-lg cursor-pointer"
//           whileHover={{
//             scale: 1.05,
//             rotate: 1,
//             boxShadow: "0px 8px 25px rgba(0, 0, 0, 0.15)",
//           }}
//           transition={{ type: "spring", stiffness: 200 }}
//         >
//           <img
//             src={profilePic}
//             alt="Kajal Jansari"
//             className="w-36 h-36 object-cover rounded-full"
//           />
//         </motion.div>
//       </motion.div>

//       {/* Heading */}
//       <motion.h1
//         className="text-4xl sm:text-5xl font-kanit font-semibold text-gray-900 mb-4 leading-snug transition-all duration-300 hover:text-yellow-600"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
//       >
//         I'm Kajal, and I am a senior <br />
//         <motion.span
//           className="block mt-2 text-5xl sm:text-6xl font-bold text-black"
//           whileHover={{
//             textShadow: "0px 0px 12px rgba(255, 213, 79, 0.8)",
//           }}
//         >
//           Front-End Developer
//         </motion.span>
//       </motion.h1>

//       {/* Subtext */}
//       <motion.p
//         className="max-w-xl text-gray-600 font-poppins text-base sm:text-lg"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
//       >
//         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lectus etiam
//         malesuada nunc lacus velit vitae egestas in.
//       </motion.p>

//       {/* Decorative Line */}
//       <motion.div
//         className="w-32 h-[2px] bg-gray-300 mt-8"
//         initial={{ scaleX: 0 }}
//         animate={{ scaleX: 1 }}
//         transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
//       ></motion.div>
//     </section>
//   );
// };

// export default Hero;


// import React from "react";
// import { motion } from "framer-motion";
// import profilePic from "../assets/kajal.png"; // replace with your actual image path

// const Hero = () => {
//   return (
//     <section className="flex flex-col items-center justify-center min-h-screen bg-[#EAF2FA] text-center px-4 overflow-hidden">
//       {/* Profile Image */}
//       <motion.div
//         className="relative mb-8"
//         initial={{ opacity: 0, y: -40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1, ease: "easeOut" }}
//       >
//         <div className="w-40 h-40 rounded-full bg-yellow-400 flex items-center justify-center overflow-hidden shadow-lg">
//           <img
//             src={profilePic}
//             alt="Kajal Jansari"
//             className="w-36 h-36 object-cover rounded-full"
//           />
//         </div>
//       </motion.div>

//       {/* Heading */}
//       <motion.h1
//         className="font-poppins font-medium text-[54px] leading-[100%] tracking-[0%] text-gray-900 mb-6 text-center align-middle"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
//       >
//         I’m Kajal, and I am a senior
//         <br />
//         <span className="block mt-2 font-medium text-[54px] leading-[100%] text-black">
//           Front-End Developer
//         </span>
//       </motion.h1>

//       {/* Subtext */}
//       <motion.p
//         className="max-w-4xl mx-auto font-poppins font-medium text-[28px] leading-[100%] tracking-[0%] text-gray-700 text-center align-middle"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
//       >
//         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lectus etiam
//         malesuada nunc lacus, velit vitae egestas in.
//       </motion.p>

//       {/* Decorative Line */}
//       <motion.div
//         className="inline-block border-b-2 border-gray-400 mt-10 px-16"
//         initial={{ scaleX: 0 }}
//         animate={{ scaleX: 1 }}
//         transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
//       ></motion.div>
//     </section>
//   );
// };

// export default Hero;

// import React from "react";
// import { motion } from "framer-motion";
// import profilePic from "../assets/kajal.png"; // replace with your actual image path

// const Hero = () => {
//   return (
//     <section className="flex flex-col items-center justify-center text-center px-4 overflow-hidden">
//       {/* Profile Image */}
//       <motion.div
//         className="relative mb-8"
//         initial={{ opacity: 0, y: -40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1, ease: "easeOut" }}
//       >
//         <div className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full bg-yellow-400 flex items-center justify-center overflow-hidden shadow-lg">
//           <img
//             src={profilePic}
//             alt="Kajal Jansari"
//             className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 object-cover rounded-full"
//           />
//         </div>
//       </motion.div>

//       {/* Heading */}
//       <motion.h1
//         className="
//           font-hiragino font-medium 
//           text-[48px] sm:text-[72px] md:text-[96px] 
//           leading-[100%] tracking-[0%] 
//           text-gray-900 mb-6 text-center align-middle
//         "
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
//       >
//         I’m Kajal, and I am a senior
//         <br />
//         <span className="block mt-2 font-bold text-[48px] sm:text-[72px] md:text-[96px] leading-[100%] text-black">
//           Front-End Developer
//         </span>
//       </motion.h1>

//       {/* Subtext */}
//       <motion.p
//         className="
//           max-w-3xl mx-auto font-hiragino font-medium 
//           text-[18px] sm:text-[24px] md:text-[32px] 
//           leading-[100%] tracking-[0%] 
//           text-gray-700 text-center align-middle
//         "
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
//       >
//         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lectus etiam
//         malesuada nunc lacus, velit vitae egestas in.
//       </motion.p>

//       {/* Decorative Line */}
//       <motion.div
//         className="inline-block border-b-2 border-gray-400 mt-10 px-12 sm:px-16 md:px-20"
//         initial={{ scaleX: 0 }}
//         animate={{ scaleX: 1 }}
//         transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
//       ></motion.div>
//     </section>
//   );
// };

// export default Hero;


import React from "react";
import { motion } from "framer-motion";
import profilePic from "../assets/kajal.png"; // your image path

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-32 py-32 overflow-hidden">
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
        I’m Kajal, and I am a senior
        <br />
        <span className="block mt-2  font-hiragino font-medium 
           text-[28px] sm:text-[32px] md:text-[48px] lg:text-[54px] xl:text-[64px] 2xl:text-[96px] leading-[1.1] text-black">
          Front-End Developer
        </span>
      </motion.h1>

      {/* Subtext */}
      <motion.p
        className="
          max-w-3xl mx-auto font-hiragino font-medium
          text-[16px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[24px] 2xl:text-[28px]
          leading-[1.4] tracking-normal
          text-[#3A3838] text-center align-middle
        "
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
      >
        Experienced React Native Developer with 5+ years in building cross-platform apps across domains like automotive, hospitality, education, fitness, insurance, and social networking — delivering seamless UI/UX, API integrations, and payment solutions.
        Skilled in React Native, React.js, Redux, REST APIs, Stripe, and Firebase, creating fast, reliable, and engaging digital experiences.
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
