import React  from "react";
import { motion } from "framer-motion";
import profilePic from "../assets/kajal.png";
// import { Car, HeartPulse, Users, Video, ShieldCheck, Utensils, GraduationCap, CreditCard } from "lucide-react";
// import ReactIcon from '../assets/icons/React.png'
// import ReduxIcon from '../assets/icons/Redux.png'
// import GraphQLIcon from '../assets/icons/GraphQL.png'
// import MaterialUIIcon from '../assets/icons/Material UI.png';
// import JavascriptIcon from '../assets/icons/JavaScript.png';
// import TypeScriptIcon from '../assets/icons/TypeScript.png';
// import HTML5Icon from '../assets/icons/HTML5.png';
// import CSS3Icon from '../assets/icons/CSS3.png';
// import stripeIcon from '../assets/icons/stripe.png';
// import applePayIcon from '../assets/icons/apple-pay.png'
// import GitIcon from '../assets/icons/Git.png';
// import GitHubIcon from '../assets/icons/GitHub.png';
// import TailwindCSSIcon from '../assets/icons/TailwindCSS.png';
// import FramerMotionIcon from '../assets/icons/FramerMotion.png';
// import FirebaseIcon from '../assets/icons/Firebase.png';
// import StripeIcon from '../assets/icons/Stripe.png';

// const projects = [
//   {
//     title: "Credit Card Management System (Fintech)",
//     techStack: [ReactIcon, ReduxIcon, GraphQLIcon, MaterialUIIcon, TypeScriptIcon, JavascriptIcon, HTML5Icon, CSS3Icon],
//     icon: CreditCard,
//     // description:
//     //   "Developed a web application that allowed employees to manage company-issued credit cards and track expenses by category. Built features such as dashboards and profile management using React, Redux, GraphQL, and Material UI. This project improved visibility for finance teams and simplified expense management across departments.",
//     description:
//       "Developed a web application that allowed employees to manage company-issued credit cards and track expenses by category. Built features such as dashboards, analytics, and profile management using React, Redux, GraphQL, and Material UI. Optimized rendering and data fetching for faster load times and smoother user interactions. This project improved visibility for finance teams, reduced manual tracking by 40%, and streamlined expense management across departments, leading to more efficient financial reporting and decision-making.",
//   },
//   {
//     title: "Motorcycle Insurance App(Insurance)",
//     techStack: [ReactIcon, ReduxIcon, JavascriptIcon, stripeIcon],
//     icon: ShieldCheck,
//     description:
//       "Developed a React Native app for managing motorcycle insurance. Integrated Stripe payments, REST APIs, and Lottie animations. The app reached 5,000+ downloads, providing customers with a modern insurance solution.",
//   },
//   {
//     title: "Mediyoga App(Health & Fitness)",
//     techStack: [ReactIcon, ReduxIcon, JavascriptIcon, applePayIcon],
//     icon: HeartPulse,
//     description:
//       "Delivered a Mediyoga web application offering exclusive fitness and yoga content with offline access and secure payments. Implemented progressive caching for faster load times, offline video playback, and Apple Pay integration for premium content. Optimized API calls and UI rendering, achieving a 35% faster page load time and 40% increase in user engagement. The platform successfully expanded Mediyoga’s digital reach, allowing users to seamlessly access content across devices.",
//   },
//   {
//     title: "Community App(Social Networking)",
//     techStack: [ReactIcon, ReduxIcon, JavascriptIcon],
//     icon: Users,
//     description:
//       "Built a social networking web application featuring real-time messaging, geolocation-based interactions, and Firebase push notifications for instant updates. Integrated Lottie animations for an engaging user interface and optimized socket communication for smooth message delivery. Improved app responsiveness by 30%, reduced message latency by 45%, and increased daily active users by 50% through better engagement and dynamic community experiences.",
//   },
//   {
//     title: "Live Conferencing Platform(Media & eLearning)",
//     techStack: [ReactIcon, ReduxIcon, JavascriptIcon, HTML5Icon, CSS3Icon, stripeIcon],
//     icon: Video,
//     description:
//       "Developed an interactive eLearning platform with live video conferencing using React, Redux, Agora.io, and Stripe payments. Enabled educators to host interactive sessions and structured learning experiences in real time.",
//   },
//   {
//     title: "Social Selling App(Automotive)",
//     techStack: [ReactIcon, ReduxIcon, JavascriptIcon, HTML5Icon, CSS3Icon, stripeIcon],
//     icon: Car,
//     description:
//       "Created a responsive web platform that enabled users to engage in social selling. Implemented custom animations, social login options, and Stripe payment integration while ensuring seamless REST API connectivity. Optimized frontend rendering and API calls for faster load times and smooth user interactions. The application increased user engagement by 35%, streamlined transactions, and simplified the social selling workflow, leading to higher conversion rates and improved overall platform efficiency.",
//   },
//   {
//     title: "Food Delivery App(Hospitality)",
//     techStack: [ReactIcon, ReduxIcon, JavascriptIcon],
//     icon: Utensils,
//     description:
//       "Built a custom delivery solution for a Japanese restaurant in the USA. Fixed issues with social login and geolocation APIs, ensuring accurate delivery tracking and smoother ordering. Helped the restaurant reduce reliance on third-party platforms.",
//   },
//   {
//     title: " Mood Analysis Platform(Education)",
//     techStack: [ReactIcon, ReduxIcon, JavascriptIcon, HTML5Icon, CSS3Icon],
//     icon: GraduationCap,
//     description:
//       "Developed a mood reporting and analysis feature for student wellbeing in an education app. Integrated Stripe subscriptions for monetization, combining learning with emotional health insights for educators and students.",
//   },


// ];

const AboutMe = () => {
  // const [showMore, setShowMore] = useState(true);
  // const [currentIndex, setCurrentIndex] = useState(0);

  // const nextProject = () => {
  //   setCurrentIndex((prev) => (prev + 1) % projects.length);
  // };

  // const prevProject = () => {
  //   setCurrentIndex((prev) =>
  //     prev === 0 ? projects.length - 1 : prev - 1
  //   );
  // };

  return (
    <section id="about" className="flex flex-col items-center px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-32 mb-[57px]">
      {/* About Section */}
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 max-w-5xl w-full">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, rotate: -8 }}
          animate={{ opacity: 1, rotate: -3 }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex justify-center md:justify-end w-full px-4"
        >
          <div
            className="
      relative 
      w-full 
      max-w-[280px] sm:max-w-[340px] md:max-w-[400px] lg:max-w-[460px] xl:max-w-[520px]
      aspect-[528/481]
      bg-[#FFD84D] 
      rounded-xl 
      rotate-[-4deg] 
      hover:rotate-0 
      transition-transform duration-500 ease-in-out 
      overflow-hidden 
      shadow-xl
    "
          >
            <img
              src={profilePic}
              alt="Kajal Jansari"
              className="
        absolute inset-0 
        w-full h-full 
        object-cover 
        rounded-xl 
        transition-transform duration-500 
        hover:scale-105
      "
            />
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          // className="text-left w-full"
          className="flex-1 max-w-xl text-center md:text-left"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-4 font-hiragino font-medium">About Me:</h2>
          <p
            className="
            font-hiragino font-regular 
            text-[14px] sm:text-[15px] md:text-[16px] lg:text-[16px] xl:text-[16px] 2xl:text-[24px] 
            leading-[1.4] md:leading-[1.3] tracking-normal 
            text-black mb-4
          "
          // className="text-black max-w-lg mb-6 text-base sm:text-lg md:text-xl font-hiragino font-regular"
          >
            I am a Frontend Developer specialising in React and React Native with
            over 6 years of experience building both web applications and mobile
            apps for iOS and Android. I've successfully delivered projects across
            industries including fintech, hospitality, education, fitness,
            insurance, social networking, and media, helping businesses launch
            apps that are not only functional but also impactful.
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
        </motion.div>
      </div>

      {/* Expanded Section */}
      {/* <AnimatePresence>
        {showMore && (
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

            {/* Project Highlights 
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
        )}
      </AnimatePresence> */}
    </section>
  )
}
export default AboutMe