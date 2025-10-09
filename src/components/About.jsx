// import React from "react";
// import FadeInSection from "./FadeInSection";

// const About = () => {
//   return (
//     <FadeInSection>
//       <section id="about" className="py-20 bg-white dark:bg-gray-800 text-center text-gray-900 dark:text-white">
//         <h2 className="text-3xl font-bold mb-6">About Me</h2>
//         <p className="max-w-xl mx-auto text-gray-700 dark:text-gray-300">
//           I am a passionate frontend developer with 10 years of experience in React.js, React Native, and building interactive web & mobile applications. I love turning ideas into functional, beautiful user experiences.
//         </p>
//       </section>
//     </FadeInSection>
//   );
// };

// export default About;

// import React from "react";
// import { motion } from "framer-motion";
import profilePic from "../assets/kajal.png"; // replace with your actual image path

// const techStack = [
//   "React Native",
//   "React JS",
//   "Next JS",
//   "Redux",
//   "TypeScript",
//   "Tailwind CSS",
// ];

// const AboutMe = () => {
//   return (
//     <section className="bg-[#eaf2f8] py-16 px-6 flex flex-col md:flex-row items-center justify-center gap-10">
//       {/* Left Image Section */}
//       <motion.div
//         initial={{ rotate: -8, opacity: 0, y: 40 }}
//         animate={{ rotate: -8, opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="relative"
//       >
//         <div className="absolute inset-0 bg-[#fdd835] rotate-[-6deg] rounded-lg w-[260px] h-[320px] md:w-[300px] md:h-[360px]" />
//         <img
//           src={profilePic}
//           alt="Profile"
//           className="relative rounded-lg object-cover w-[260px] h-[320px] md:w-[300px] md:h-[360px] shadow-lg"
//         />
//       </motion.div>

//       {/* Right Text Section */}
//       <motion.div
//         initial={{ opacity: 0, x: 40 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.9 }}
//         className="max-w-xl text-center md:text-left"
//       >
//         <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
//           About Me:
//         </h2>
//         <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
//           I am a <b>Frontend Developer</b> specialising in <b>React</b> and{" "}
//           <b>React Native</b> with over <b>6 years</b> of experience building
//           both web applications and mobile apps for iOS and Android. I’ve
//           successfully delivered projects across industries including fintech,
//           hospitality, education, fitness, insurance, social networking, and
//           media, helping businesses launch apps that are not only functional but
//           also impactful.
//         </p>

//         {/* Tech Tags */}
//         <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-6">
//           {techStack.map((tech, index) => (
//             <motion.span
//               key={index}
//               whileHover={{ scale: 1.1 }}
//               className="px-4 py-2 bg-gray-200 text-gray-800 font-medium rounded-md cursor-default shadow-sm"
//             >
//               {tech}
//             </motion.span>
//           ))}
//         </div>

//         {/* Read More Button */}
//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           className="bg-[#e53935] text-white font-medium px-6 py-3 rounded-md shadow-md hover:bg-[#d32f2f] transition-all"
//         >
//           Read More...
//         </motion.button>
//       </motion.div>
//     </section>
//   );
// };

// export default AboutMe;


import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "Credit Card Management System (Fintech)",
    icon: "🌐",
    description:
      "Developed a web application that allowed employees to manage company-issued credit cards and track expenses by category. Built features such as card dashboards and profile management using React, Redux, GraphQL, and Material UI. This project improved visibility for finance teams and simplified expense management across departments.",
  },
  {
    title: "Fitness Coaching App",
    icon: "🏋️",
    description:
      "Created a cross-platform mobile app using React Native for booking live fitness sessions, tracking progress, and personalized plans. Integrated Firebase for real-time updates and Stripe for payments.",
  },
  {
    title: "E-learning Platform",
    icon: "📚",
    description:
      "Built a responsive web platform with course creation, video hosting, and real-time student-teacher chat. Implemented GraphQL for efficient data handling and used Lottie animations for an engaging UI.",
  },
];

export default function AboutMeExpandableWithCarousel() {
  const [expanded, setExpanded] = useState(false);
  const [currentProject, setCurrentProject] = useState(0);

  const handlePrev = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  return (
    <div className="bg-[#eaf4fb] py-16 px-4 flex flex-col items-center">
      {/* About Me */}
      <div className="flex flex-col lg:flex-row gap-8 items-center max-w-6xl w-full">
        {/* Profile Image */}
        <motion.div
          className="w-[260px] h-[300px] bg-yellow-300 rotate-[-6deg] overflow-hidden rounded-md shadow-lg"
          whileHover={{ rotate: -4 }}
        >
          <img
            src={profilePic}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Bio */}
        <div className="text-center lg:text-left max-w-xl">
          <h2 className="text-2xl font-bold mb-4">About Me:</h2>
          <p className="text-gray-700">
            I am a Frontend Developer specialising in React and React Native with over 6 years of
            experience building both web applications and mobile apps for iOS and Android.
          </p>

          {/* Expandable Section */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
                className="overflow-hidden"
              >
                <div className="mt-4 text-gray-700 space-y-6">
                  <p>
                    I've successfully delivered projects across industries including fintech,
                    hospitality, education, fitness, insurance, social networking, and media,
                    helping businesses launch apps that are not only functional but also impactful.
                  </p>

                  {/* Core Expertise */}
                  <div>
                    <h3 className="text-xl font-semibold mt-6 mb-2">Core Expertise</h3>
                    <ul className="list-disc list-inside text-sm text-left space-y-1">
                      <li>
                        Frontend Development: React.js, React Native, Redux, JavaScript (ES6+),
                        HTML, CSS
                      </li>
                      <li>API Integrations: REST APIs, GraphQL</li>
                      <li>Payments & Monetization: Stripe, Apple Pay</li>
                      <li>
                        UI/UX Development: Material UI, responsive design, Lottie animations
                      </li>
                      <li>
                        Collaboration Tools: Firebase, real-time notifications, third-party service
                        integrations
                      </li>
                    </ul>
                  </div>

                  {/* Project Highlights Carousel */}
                  {/* Project Highlights Carousel */}
                  <div>
                    <h3 className="text-xl font-semibold mt-6 mb-3">Project Highlights</h3>

                    <div className="relative bg-gray-100 p-5 rounded-md shadow-sm overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentProject}
                          drag="x"
                          dragConstraints={{ left: 0, right: 0 }}
                          onDragEnd={(event, info) => {
                            if (info.offset.x < -100) {
                              handleNext();
                            } else if (info.offset.x > 100) {
                              handlePrev();
                            }
                          }}
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -50 }}
                          transition={{ duration: 0.4 }}
                          className="cursor-grab active:cursor-grabbing"
                        >
                          <h4 className="font-semibold mb-1 text-lg">
                            {projects[currentProject].icon} {projects[currentProject].title}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {projects[currentProject].description}
                          </p>
                        </motion.div>
                      </AnimatePresence>

                      {/* Navigation Buttons */}
                      <div className="flex justify-between mt-4">
                        <button
                          onClick={handlePrev}
                          className="bg-white hover:bg-gray-200 p-2 rounded-full shadow"
                        >
                          ←
                        </button>
                        <button
                          onClick={handleNext}
                          className="bg-white hover:bg-gray-200 p-2 rounded-full shadow"
                        >
                          →
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Expand Button */}
          <motion.button
            onClick={() => setExpanded(!expanded)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 bg-[#D32F2F] text-white px-6 py-2 rounded-md text-sm font-medium"
          >
            {expanded ? "Show Less" : "Read More..."}
          </motion.button>
        </div>
      </div>
    </div>
  );
}


