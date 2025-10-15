// import { useRef, useEffect, useState } from "react";
// import { motion, useMotionValue, useAnimation } from "framer-motion";
// import dummyImage from "../assets/dummyImage.jpg";

// const industries = [
//   { id: 1, title: "Automotive" },
//   { id: 4, title: "Health & Fitness" },
//   { id: 6, title: "Social Networking" },
//   { id: 7, title: "Media & eLearning" },
//   { id: 5, title: "Insurance" },
//   { id: 2, title: "Hospitality" },
//   { id: 3, title: "Education" },
// ];

// export default function Industries() {
//   const carouselRef = useRef(null);
//   const [width, setWidth] = useState(0);
//   const x = useMotionValue(0);
//   const controls = useAnimation();

//   useEffect(() => {
//     if (carouselRef.current) {
//       // Adjust width based on scroll area
//       setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth + 32);
//     }
//   }, []);

//   // 🔁 Auto-scroll effect
//   useEffect(() => {
//     let animation;
//     const scrollSpeed = 0.5; // adjust speed

//     const scroll = () => {
//       const currentX = x.get();
//       let nextX = currentX - scrollSpeed;

//       // Reset scroll position if reached the end
//       if (nextX < -width) {
//         nextX = 0;
//       }

//       x.set(nextX);
//       animation = requestAnimationFrame(scroll);
//     };

//     animation = requestAnimationFrame(scroll);

//     return () => cancelAnimationFrame(animation);
//   }, [width, x]);

//   return (
//     <section
//       id="industries"
//       className="flex flex-col items-center px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-32 mb-[57px]"
//     >
//       {/* Header */}
//       <div className="text-center max-w-2xl">
//         <h2 className="text-[28px] sm:text-[28px] md:text-[36px] lg:text-[36px] xl:text-[36px] 2xl:text-[63px] font-medium mb-4 font-hiragino">
//           Industries & Experience
//         </h2>
//         <p className="text-[#3a3838] text-[16px] md:text-[18px] xl:text-[18px] 2xl:text-[24px] font-medium font-hiragino">
//           I’ve delivered impactful digital solutions across diverse industries — from healthcare and education to social networking and fintech.
// Each project reflects innovation, performance, and user-centered design tailored to business goals.
//         </p>
//       </div>

//       {/* Draggable + Auto-scrolling Carousel */}
//       <div className="relative w-full max-w-5xl mt-12 overflow-hidden select-none">
//         {/* Gradients */}
//         <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-black/60 to-transparent z-10 pointer-events-none" />
//         <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-black/60 to-transparent z-10 pointer-events-none" />

//         <motion.div
//           ref={carouselRef}
//           className="cursor-grab active:cursor-grabbing px-8 touch-pan-x"
//           drag="x"
//           dragConstraints={{ right: 0, left: -width }}
//           style={{ x }}
//         >
//           <div className="flex gap-6 pr-8">
//             {industries.map((item) => (
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 key={item.id}
//                 className="min-w-[186px] flex-shrink-0 rounded-xl overflow-hidden bg-white shadow-sm"
//               >
//                 <div className="w-full h-[184px] bg-gradient-to-tr from-pink-200 to-orange-100 flex items-center justify-center">
//                   <img
//                     src={dummyImage}
//                     alt={item.title}
//                     className="object-cover w-full h-full"
//                   />
//                 </div>
//                 <div className="text-center py-3 text-black text-[16px] font-medium font-hiragino">
//                   {item.title}
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* <div className="text-center text-xs text-gray-400 mt-2">
//           Drag with mouse or swipe with finger
//         </div> */}
//       </div>
//     </section>
//   );
// }

// src/components/Industries.jsx
import { useRef, useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";
import { Car, HeartPulse, Users, Video, ShieldCheck, Utensils, GraduationCap, CreditCard } from "lucide-react";

const industries = [
  { id: 1, title: "Automotive", Icon: Car },
  { id: 2, title: "Hospitality", Icon: Utensils },
  { id: 3, title: "Education", Icon: GraduationCap },
  { id: 4, title: "Health & Fitness", Icon: HeartPulse },
  { id: 5, title: "Insurance", Icon: ShieldCheck },
  { id: 6, title: "Social Networking", Icon: Users },
  { id: 7, title: "Media & eLearning", Icon: Video },
  { id: 8, title: "Fintech", Icon: CreditCard },
];

export default function Industries() {
  const carouselRef = useRef(null);
  const [width, setWidth] = useState(0);
  const x = useMotionValue(0);

  useEffect(() => {
    if (carouselRef.current) {
      // Adjust width based on scroll area
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth + 32);
    }
  }, []);

  // 🔁 Auto-scroll effect
  useEffect(() => {
    let animation;
    const scrollSpeed = 0.5; // adjust speed

    const scroll = () => {
      const currentX = x.get();
      let nextX = currentX - scrollSpeed;

      // Reset scroll position if reached the end
      if (nextX < -width) {
        nextX = 0;
      }

      x.set(nextX);
      animation = requestAnimationFrame(scroll);
    };

    animation = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animation);
  }, [width, x]);

  return (
    <section
      id="industries"
      className="flex flex-col items-center px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-32 mb-[57px]"
    >
      {/* Header */}
      <div className="text-center max-w-2xl">
        <h2 className="text-[28px] sm:text-[28px] md:text-[36px] lg:text-[36px] xl:text-[36px] 2xl:text-[63px] font-medium mb-4 font-hiragino">
          Industries & Experience
        </h2>
        <p className="text-[#3a3838] text-[16px] md:text-[18px] xl:text-[18px] 2xl:text-[24px] font-medium font-hiragino">
          I’ve delivered impactful digital solutions across diverse industries — from healthcare and education to social networking and fintech.
          {/* Each project reflects innovation, performance, and user-centered design tailored to business goals. */}
        </p>
      </div>

      {/* Draggable + Auto-scrolling Carousel */}
      <div className="relative w-full max-w-5xl mt-12 overflow-hidden select-none">
        {/* Gradients */}
        {/* <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-black/60 to-transparent z-10 pointer-events-none" /> */}
        {/* <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-black/60 to-transparent z-10 pointer-events-none" /> */}
              {/* 🪄 Left Mask - matches #EAF2FA */}
        <div
          className="absolute left-0 top-0 h-full w-24 bg-[#EAF2FA] z-10 pointer-events-none 
          [mask-image:linear-gradient(to_right,rgba(234,242,250,1),rgba(234,242,250,0))] 
          [mask-size:100%_100%] [mask-repeat:no-repeat] 
          [-webkit-mask-image:linear-gradient(to_right,rgba(234,242,250,1),rgba(234,242,250,0))]"
        />
        {/* 🪄 Right Mask - matches #EAF2FA */}
        <div
          className="absolute right-0 top-0 h-full w-24 bg-[#EAF2FA] z-10 pointer-events-none 
          [mask-image:linear-gradient(to_left,rgba(234,242,250,1),rgba(234,242,250,0))] 
          [mask-size:100%_100%] [mask-repeat:no-repeat] 
          [-webkit-mask-image:linear-gradient(to_left,rgba(234,242,250,1),rgba(234,242,250,0))]"
        />
        <motion.div
          ref={carouselRef}
          className="cursor-grab active:cursor-grabbing px-8 touch-pan-x"
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          style={{ x }}
        >
          <div className="flex gap-6 pr-8">
            {/* {industries.map((item) => (
              <motion.div
                whileHover={{ scale: 1.05 }}
                key={item.id}
                className="min-w-[186px] flex-shrink-0 rounded-xl overflow-hidden bg-white shadow-sm"
              >
                <div className="w-full h-[184px] bg-gradient-to-tr from-pink-200 to-orange-100 flex items-center justify-center">
                  <img
                    src={dummyImage}
                    alt={item.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="text-center py-3 text-black text-[16px] font-medium font-hiragino">
                  {item.title}
                </div>
              </motion.div>
            ))} */}
            {industries.map((item) => (
              <motion.article
                key={item.id}
                whileHover={{ scale: 1.05 }}
                className="min-w-[186px] sm:min-w-[200px] md:min-w-[220px] flex-shrink-0 rounded-xl overflow-hidden bg-white shadow-sm"
                aria-label={`${item.title} industry`}
                role="group"
              >
                <div className="w-full h-[184px] bg-gradient-to-tr from-pink-200 to-orange-100 flex items-center justify-center">
                  {/* icon centered */}
                  <item.Icon className="w-12 h-12 text-gray-700" aria-hidden />
                </div>
                <div className="text-center py-3 text-black text-[16px] font-medium font-hiragino">
                  {item.title}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* <div className="text-center text-xs text-gray-400 mt-2">
          Drag with mouse or swipe with finger
        </div> */}
      </div>
    </section>
  );
}
