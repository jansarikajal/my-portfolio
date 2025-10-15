// import React from "react";
// import { motion } from "framer-motion";

// const ProjectsSection = () => {
//     return (
//         <section className="bg-[#EAF2FA] py-24 px-4 sm:px-4 md:px-8 lg:px-12 xl:px-16 2xl:px-20 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden">
//             {/* Left Text Section */}
//             <motion.div
//                 // className="flex-1 max-w-xl text-left"
//                 initial={{ opacity: 0, x: -60 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 1, ease: "easeOut" }}
//             >
//                 {/* <h2 className="font-hiragino font-medium text-[48px] sm:text-[56px] md:text-[64px] text-black mb-6 leading-[100%] tracking-[0%] align-middle">
//                     Projects I’ve Worked On
//                 </h2> */}
//                 <h2 className="font-hiragino font-medium
//                text-[24px] 
//                sm:text-[28px] 
//                md:text-[30px] 
//                lg:text-[30px] 
//                xl:text-[32px] 
//                2xl:text-[48px]
//                text-black mb-6 
//                leading-[100%] 
//                tracking-[0%] 
//                align-middle">
//                     Projects I’ve Worked On
//                 </h2>


//                 <p className="font-hiragino font-medium
//                text-[14px] 
//                sm:text-[15px] 
//                md:text-[15px] 
//                lg:text-[16px] 
//                xl:text-[16px] 
//                2xl:text-[24px]
//                leading-[130%] 
//                md:leading-[120%] 
//                tracking-[0%] 
//                align-middle 
//                text-black">
//   Lorem ipsum dolor sit amet consectetur adipiscing elit lectus etiam
//   malesuada nunc lacus velit vitae egestas i. Lorem ipsum dolor sit amet
//   consectetur adipiscing elit lectus etiam malesuada nunc lacus velit
//   vitae egestas i. Lorem ipsum dolor sit amet consectetur adipiscing
//   elit lectus etiam malesuada nunc lacus velit vitae egestas i.
// </p>


//             </motion.div>

//             {/* Right Image (tilted card) */}
//             <motion.div
//                 // className="flex-1 flex justify-center md:justify-end"
//                 initial={{ opacity: 0, rotate: -6, y: 40 }}
//                 animate={{ opacity: 1, rotate: 0, y: 0 }}
//                 transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
//             >
//                 {/* <div className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[360px] md:h-[360px] bg-gray-300 rounded-md shadow-lg rotate-[-3deg] hover:rotate-0 transition-transform duration-500"></div> */}
//                     <div className="
//   w-full h-auto
//   sm:w-[300px] sm:h-[280px]
//   md:w-[360px] md:h-[320px]
//   lg:w-[420px] lg:h-[380px]
//   xl:w-[460px] xl:h-[420px]
//   2xl:w-[528px] 2xl:h-[481px]
//   bg-gray-300 rounded-md shadow-lg rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
// </div>

//             </motion.div>
//         </section>
//     );
// };

// export default ProjectsSection;


import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import profilePic from "../assets/ProjectWorkedOn.svg";
import { Car, HeartPulse, Users, Video, ShieldCheck, Utensils, GraduationCap, CreditCard } from "lucide-react";
import ReactIcon from '../assets/icons/React.png'
import ReduxIcon from '../assets/icons/Redux.png'
import GraphQLIcon from '../assets/icons/GraphQL.png'
import MaterialUIIcon from '../assets/icons/Material UI.png';
import JavascriptIcon from '../assets/icons/JavaScript.png';
import TypeScriptIcon from '../assets/icons/TypeScript.png';
import HTML5Icon from '../assets/icons/HTML5.png';
import CSS3Icon from '../assets/icons/CSS3.png';
import stripeIcon from '../assets/icons/stripe.png';
import applePayIcon from '../assets/icons/apple-pay.png'

const projects = [
  {
    title: "Credit Card Management System (Fintech)",
    techStack: [ReactIcon, ReduxIcon, GraphQLIcon, MaterialUIIcon, TypeScriptIcon, JavascriptIcon, HTML5Icon, CSS3Icon],
    icon: CreditCard,
    // description:
    //   "Developed a web application that allowed employees to manage company-issued credit cards and track expenses by category. Built features such as dashboards and profile management using React, Redux, GraphQL, and Material UI. This project improved visibility for finance teams and simplified expense management across departments.",
    description:
      "Developed a web application that allowed employees to manage company-issued credit cards and track expenses by category. Built features such as dashboards, analytics, and profile management using React, Redux, GraphQL, and Material UI. Optimized rendering and data fetching for faster load times and smoother user interactions. This project improved visibility for finance teams, reduced manual tracking by 40%, and streamlined expense management across departments, leading to more efficient financial reporting and decision-making.",
  },
  {
    title: "Motorcycle Insurance App(Insurance)",
    techStack: [ReactIcon, ReduxIcon, JavascriptIcon, stripeIcon],
    icon: ShieldCheck,
    description:
      "Developed a React Native app for managing motorcycle insurance. Integrated Stripe payments, REST APIs, and Lottie animations. The app reached 5,000+ downloads, providing customers with a modern insurance solution.",
  },
  {
    title: "Mediyoga App(Health & Fitness)",
    techStack: [ReactIcon, ReduxIcon, JavascriptIcon, applePayIcon],
    icon: HeartPulse,
    description:
      "Delivered a Mediyoga web application offering exclusive fitness and yoga content with offline access and secure payments. Implemented progressive caching for faster load times, offline video playback, and Apple Pay integration for premium content. Optimized API calls and UI rendering, achieving a 35% faster page load time and 40% increase in user engagement. The platform successfully expanded Mediyoga’s digital reach, allowing users to seamlessly access content across devices.",
  },
  {
    title: "Community App(Social Networking)",
    techStack: [ReactIcon, ReduxIcon, JavascriptIcon],
    icon: Users,
    description:
      "Built a social networking web application featuring real-time messaging, geolocation-based interactions, and Firebase push notifications for instant updates. Integrated Lottie animations for an engaging user interface and optimized socket communication for smooth message delivery. Improved app responsiveness by 30%, reduced message latency by 45%, and increased daily active users by 50% through better engagement and dynamic community experiences.",
  },
  {
    title: "Live Conferencing Platform(Media & eLearning)",
    techStack: [ReactIcon, ReduxIcon, JavascriptIcon, HTML5Icon, CSS3Icon, stripeIcon],
    icon: Video,
    description:
      "Developed an interactive eLearning platform with live video conferencing using React, Redux, Agora.io, and Stripe payments. Enabled educators to host interactive sessions and structured learning experiences in real time.",
  },
  {
    title: "Social Selling App(Automotive)",
    techStack: [ReactIcon, ReduxIcon, JavascriptIcon, HTML5Icon, CSS3Icon, stripeIcon],
    icon: Car,
    description:
      "Created a responsive web platform that enabled users to engage in social selling. Implemented custom animations, social login options, and Stripe payment integration while ensuring seamless REST API connectivity. Optimized frontend rendering and API calls for faster load times and smooth user interactions. The application increased user engagement by 35%, streamlined transactions, and simplified the social selling workflow, leading to higher conversion rates and improved overall platform efficiency.",
  },
  {
    title: "Food Delivery App(Hospitality)",
    techStack: [ReactIcon, ReduxIcon, JavascriptIcon],
    icon: Utensils,
    description:
      "Built a custom delivery solution for a Japanese restaurant in the USA. Fixed issues with social login and geolocation APIs, ensuring accurate delivery tracking and smoother ordering. Helped the restaurant reduce reliance on third-party platforms.",
  },
  {
    title: " Mood Analysis Platform(Education)",
    techStack: [ReactIcon, ReduxIcon, JavascriptIcon, HTML5Icon, CSS3Icon],
    icon: GraduationCap,
    description:
      "Developed a mood reporting and analysis feature for student wellbeing in an education app. Integrated Stripe subscriptions for monetization, combining learning with emotional health insights for educators and students.",
  },


];

const ProjectsSection = () => {
  const [showMore, setShowMore] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? projects.length - 1 : prev - 1
    );
  };
  return (
    <section
      id="projects"
      // className="
      //   px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-32 mb-[57px]
      //   flex flex-col md:flex-row 
      //   items-center justify-between 
      //   gap-12 overflow-hidden
      // "
      className="flex flex-col items-center px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-32 mb-[57px]"
    >
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 max-w-5xl w-full">
        {/*  // mb-[37px] */}
        {/* Left Text Section */}
        <motion.div
          // className="flex-1 max-w-xl text-center md:text-left"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2
            // className="
            //   font-hiragino font-medium 
            //   text-[22px] sm:text-[26px] md:text-[30px] lg:text-[32px] xl:text-[32px] 2xl:text-[48px]
            //   text-black mb-6 leading-[1.1] tracking-normal
            // "
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-4 font-hiragino font-medium"
          >
            Projects I’ve Worked On
          </h2>

          <p
            className="
            font-hiragino font-regular 
            text-[14px] sm:text-[15px] md:text-[16px] lg:text-[16px] xl:text-[16px] 2xl:text-[24px] 
            leading-[1.4] md:leading-[1.3] tracking-normal 
            text-black mb-4
          "
          // className="text-black max-w-lg mb-6 text-base sm:text-lg md:text-xl font-hiragino font-regular"
          >
            {/* I’ve worked on diverse projects across multiple industries, each focused on creating seamless, engaging, and high-performing digital experiences. From developing a Social Selling App in the automotive sector with custom animations and Stripe payments, to building a Food Delivery App that enhanced geolocation accuracy and user experience for a Japanese restaurant. In the Education domain, I built a Mood Analysis Platform with Stripe subscriptions to support student wellbeing. For Health & Fitness, I delivered the Mediyoga App featuring offline video access and Apple Pay integration. I also created a Motorcycle Insurance App that simplified policy management and achieved 5,000+ downloads. My Social Networking app fostered real-time community engagement through geolocation and Firebase chat, while my Media & eLearning Platform combined on-demand learning with live video conferencing via Agora.io and Stripe. Each project reflects my passion for crafting impactful, user-centered solutions using React Native and modern web technologies. */}
            I’ve worked on a wide range of projects across industries, building fast, engaging, and user-focused digital products. From developing a Social Selling App with Stripe payments and custom animations to creating a Food Delivery App that improved geolocation and delivery tracking. In Education, I built a Mood Analysis Platform supporting student wellbeing with Stripe subscriptions. For Health & Fitness, I delivered the Mediyoga App featuring offline video streaming and Apple Pay. I also developed a Motorcycle Insurance App with Stripe and Lottie animations, achieving 5,000+ downloads. My Social Networking App enabled real-time chat and geolocation features, while my Media & eLearning Platform blended live conferencing and on-demand learning using Agora.io and React Native technologies.
          </p>
          {/* Skill Buttons */}
          {/* {!showMore && <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
            {[
              "React native", "React", "Redux", "JavaScript", "REST API", "GraphQL"
            ].map(
              (skill, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1 sm:px-4 sm:py-2 bg-gray-300 text-xs sm:text-sm rounded-md shadow-sm font-hiragino font-medium"
                >
                  {skill}
                </motion.button>
              )
            )}
          </div>} */}

          {/* Read More Button */}
          {/* <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowMore(!showMore)}
            className="bg-[#E94E4E] text-white px-4 sm:px-5 py-2 rounded-md font-medium shadow-md font-hiragino font-medium"
          >
            {showMore ? "Show Less" : "Read More..."}
          </motion.button> */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
            {[
              "React native", "React", "Redux", "JavaScript", "REST API", "GraphQL"
            ].map(
              (skill, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1 sm:px-4 sm:py-2 bg-gray-300 text-xs sm:text-sm rounded-md shadow-sm font-hiragino font-medium"
                >
                  {skill}
                </motion.button>
              )
            )}
          </div>
        </motion.div>

        {/* Right Image (tilted card) */}
        {/* <motion.div
          className="flex-1 flex justify-center md:justify-end w-full max-w-[550px]"
          initial={{ opacity: 0, rotate: -6, y: 40 }}
          animate={{ opacity: 1, rotate: 0, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
        >
          <div
            className="
            w-full 
            aspect-[528/481]
            max-w-[300px] sm:max-w-[320px] md:max-w-[360px] lg:max-w-[420px] xl:max-w-[460px] 2xl:max-w-[528px]
            bg-gray-300 rounded-md shadow-lg 
            rotate-[-3deg] hover:rotate-0 
            transition-transform duration-500
            bg-gradient-to-tr from-pink-200 to-orange-100 
          "
          >
            <img
              src={profilePic}
              alt="Kajal Jansari"
              className="
                    absolute inset-0 
                    w-full h-full 
                    object-contain 
                    rounded-xl 
                    transition-transform duration-500 
                    hover:scale-105
                    p-[50px]
                  "
            />
          </div>
        </motion.div> */}
      </div>
      {/* Expanded Section */}
      <AnimatePresence>
        {/* {showMore && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-8 sm:mt-12 max-w-4xl w-full bg-white shadow-lg rounded-xl p-4 sm:p-8 font-hiragino font-medium"
          >
            {/* Core Expertise *
            <h3 className="text-xl sm:text-2xl font-bold mb-4 font-hiragino font-medium">Core Expertise</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-8 text-sm sm:text-base font-hiragino font-medium">
              <li>
                <strong>Frontend:</strong> React.js, React Native, Redux, JavaScript (ES6+), HTML, CSS
              </li>
              <li>
                <strong>APIs:</strong> REST APIs, GraphQL
              </li>
              <li>
                <strong>Payments:</strong> Stripe, Apple Pay
              </li>
              <li>
                <strong>UI/UX:</strong> Material UI, responsive design, Lottie animations
              </li>
              <li>
                <strong>Collaboration:</strong> Firebase, third-party integrations
              </li>
            </ul>

            {/* Project Highlights *
            <h3 className="text-xl sm:text-2xl font-bold mb-4 font-hiragino font-medium">Project Highlights</h3>

            <div className="bg-[#F2F6F8] p-4 sm:p-6 rounded-lg shadow-inner relative">
              <AnimatePresence mode="wait">
                <div className="mb-2">
                  {React.createElement(projects[currentIndex].icon, { className: "h-8 w-8 text-gray-800" })}
                </div>
                <motion.div
                  key={projects[currentIndex].title}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                >
                  <h4 className="font-bold mb-2 text-base sm:text-lg font-hiragino font-medium">
                    {projects[currentIndex].title}
                  </h4>
                  <p className="text-gray-700 text-sm sm:text-base font-hiragino font-medium">
                    {projects[currentIndex].description}
                  </p>

                  <div className="flex space-x-4 mt-3">
                    {projects[currentIndex].techStack.map((TechIcon, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <img
                          src={TechIcon} // path to tech image
                          alt={TechIcon}
                          className="h-6 w-6"
                        />
                        {/* Optional label *
                        {/* <span className="text-xs mt-1">{projects[currentIndex].techLabels[index]}</span> *
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Buttons *
              <div className="flex justify-center gap-4 mt-6">
                <button
                  onClick={prevProject}
                  className="p-2 sm:p-3 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
                >
                  ⬅
                </button>
                <button
                  onClick={nextProject}
                  className="p-2 sm:p-3 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
                >
                  ➡
                </button>
              </div>
            </div>
          </motion.div>
        )} */}
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl w-full bg-white shadow-lg rounded-xl p-4 sm:p-8 font-hiragino font-medium"
          >
           

            {/* Project Highlights */}
            <h3 className="text-xl sm:text-2xl font-bold mb-4 font-hiragino font-medium">Project Highlights</h3>

            <div className="bg-[#F2F6F8] p-4 sm:p-6 rounded-lg shadow-inner relative">
              <AnimatePresence mode="wait">
                <div className="mb-2">
                  {React.createElement(projects[currentIndex].icon, { className: "h-8 w-8 text-gray-800" })}
                </div>
                <motion.div
                  key={projects[currentIndex].title}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                >
                  <h4 className="font-bold mb-2 text-base sm:text-lg font-hiragino font-medium">
                    {projects[currentIndex].title}
                  </h4>
                  <p className="text-gray-700 text-sm sm:text-base font-hiragino font-medium">
                    {projects[currentIndex].description}
                  </p>

                  <div className="flex space-x-4 mt-3">
                    {projects[currentIndex].techStack.map((TechIcon, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <img
                          src={TechIcon} // path to tech image
                          alt={TechIcon}
                          className="h-6 w-6"
                        />
                        {/* Optional label */}
                        {/* <span className="text-xs mt-1">{projects[currentIndex].techLabels[index]}</span> */}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-center gap-4 mt-6">
                <button
                  onClick={prevProject}
                  className="p-2 sm:p-3 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
                >
                  ⬅
                </button>
                <button
                  onClick={nextProject}
                  className="p-2 sm:p-3 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
                >
                  ➡
                </button>
              </div>
            </div>

             {/* Core Expertise */}
            <h3 className="text-xl sm:text-2xl font-bold mt-8 mb-4 font-hiragino font-medium">Core Expertise</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 text-sm sm:text-base font-hiragino font-medium">
              <li>
                <strong>Frontend:</strong> React.js, React Native, Redux, JavaScript (ES6+), HTML, CSS
              </li>
              <li>
                <strong>APIs:</strong> REST APIs, GraphQL
              </li>
              <li>
                <strong>Payments:</strong> Stripe, Apple Pay
              </li>
              <li>
                <strong>UI/UX:</strong> Material UI, responsive design, Lottie animations
              </li>
              <li>
                <strong>Collaboration:</strong> Firebase, third-party integrations
              </li>
            </ul>
          </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
