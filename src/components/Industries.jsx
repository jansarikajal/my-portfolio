// import { motion } from 'framer-motion';

// const industries = [
//   {
//     label: 'Automotive',
//     image: 'https://via.placeholder.com/200x240.png?text=Automotive',
//   },
//   {
//     label: 'Automotive',
//     image: 'https://via.placeholder.com/200x240.png?text=Automotive',
//   },
//   {
//     label: 'Automotive',
//     image: 'https://via.placeholder.com/200x240.png?text=Automotive',
//   },
//   {
//     label: 'Automotive',
//     image: 'https://via.placeholder.com/200x240.png?text=Automotive',
//   },
//   {
//     label: 'Automotive',
//     image: 'https://via.placeholder.com/200x240.png?text=Automotive',
//   },
// ];

// export default function Industries() {
//   return (
//     <section className="bg-blue-50 py-16 text-center relative overflow-hidden">
//       <h2 className="text-3xl font-bold mb-4">Industries & Experience</h2>
//       <p className="max-w-xl mx-auto text-gray-600 mb-8 text-sm">
//         Lorem ipsum dolor sit amet consectetur adipiscing elit lectus etiam malesuada nunc lacus
//         velit vitae egestas i
//       </p>

//       {/* Scrollable card container */}
//       <div className="relative overflow-x-auto scrollbar-hide px-10">
//         {/* Left Gradient */}
//         <div className="absolute top-0 left-0 h-full w-16 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
//         {/* Right Gradient */}
//         <div className="absolute top-0 right-0 h-full w-16 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

//         <div className="flex gap-4 min-w-max">
//           {industries.map((industry, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//               className="flex-shrink-0 w-48 bg-white rounded-xl shadow-md overflow-hidden"
//             >
//               <img
//                 src={industry.image}
//                 alt={industry.label}
//                 className="w-full h-48 object-cover"
//               />
//               <div className="p-2 text-sm font-medium text-gray-800">{industry.label}</div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* CTA Button */}
//       <div className="mt-10">
//         <button className="bg-red-600 text-white py-3 px-10 rounded hover:bg-red-700 transition">
//           Learn More
//         </button>
//       </div>
//     </section>
//   );
// }


// IndustriesExperience.tsx
// import { motion } from "framer-motion";

// const industries = [
//   { id: 1, title: "Automotive" },
//   { id: 2, title: "Automotive" },
//   { id: 3, title: "Automotive" },
//   { id: 4, title: "Automotive" },
// ];

// export default function IndustriesExperience() {
//   return (
//     <div className="bg-[#eaf4fb] min-h-screen flex flex-col items-center py-16 px-4">
//       {/* Title & Description */}
//       <div className="text-center max-w-2xl">
//         <h2 className="text-4xl font-semibold mb-4">Industries & Experience</h2>
//         <p className="text-gray-600">
//           Lorem ipsum dolor sit amet consectetur adipiscing eli lectus etiam
//           malesuada nunc lacus velit vitae egestas i
//         </p>
//       </div>

//       {/* Scrollable Card Section */}
//       <div className="relative w-full max-w-5xl mt-12 overflow-hidden">
//         {/* Left Gradient */}
//         <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-black/60 to-transparent z-10 pointer-events-none" />
//         {/* Right Gradient */}
//         <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-black/60 to-transparent z-10 pointer-events-none" />

//         <div className="flex gap-6 overflow-x-auto px-8 scrollbar-hide">
//           {industries.map((item) => (
//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               key={item.id}
//               className="min-w-[200px] flex-shrink-0 rounded-xl overflow-hidden bg-white shadow-sm"
//             >
//               <div className="w-full h-[200px] bg-gradient-to-tr from-pink-200 to-orange-100 flex items-center justify-center">
//                 {/* You can replace this with an actual image */}
//                 <img
//                   src="https://via.placeholder.com/150/FFA07A/000000?text=Image"
//                   alt={item.title}
//                   className="object-cover w-full h-full"
//                 />
//               </div>
//               <div className="text-center py-3 text-gray-800 font-medium">
//                 {item.title}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* CTA Button */}
//       <button className="mt-16 bg-[#D32F2F] hover:bg-red-700 text-white text-lg px-12 py-3 rounded-md transition">
//         CTA Button
//       </button>
//     </div>
//   );
// }


import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import dummyImage from "../assets/dummyImage.jpg";
const industries = [
  { id: 1, title: "Automotive" },
  { id: 4, title: "Health & Fitness" },
  { id: 6, title: "Social Networking" },
  { id: 7, title: "Media & eLearning" },
  { id: 5, title: "Insurance" },
  { id: 2, title: "Hospitality" },
  { id: 3, title: "Education" },
];

export default function Industries() {
  const carouselRef = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (carouselRef.current) {
      // Add extra 32px (8 * 4) for px-8 padding on right so last item is visible
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth + 32);
    }
  }, []);

  return (
  <section id="industries" className="flex flex-col items-center px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-32 mb-[57px]">
      {/* Header */}
      <div className="text-center max-w-2xl">
        <h2 className="text-[28px] sm:text-[28px] md:text-[36px] lg:text-[36px] xl:text-[36px] 2xl:text-[63px] font-medium mb-4 font-hiragino">Industries & Experience</h2>
        <p className="text-[#3a3838] text-[16px] md:text-[18px] lg:text-[24p18pxx] xl:text-[18px] 2xl:text-[24px] font-medium font-hiragino">
          Lorem ipsum dolor sit amet consectetur adipiscing eli lectus etiam malesuada nunc lacus velit vitae egestas i
        </p>
      </div>

      {/* Draggable Carousel Section (mouse & touch supported) */}
      <div className="relative w-full max-w-5xl mt-12 overflow-hidden select-none">
        {/* Left Gradient */}
        <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-black/60 to-transparent z-10 pointer-events-none" />
        {/* Right Gradient */}
        <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-black/60 to-transparent z-10 pointer-events-none" />

        <motion.div
          ref={carouselRef}
          className="cursor-grab active:cursor-grabbing px-8 touch-pan-x"
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
        >
          <div className="flex gap-6 pr-8">
            {industries.map((item) => (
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
                <div className="text-center py-3 text-black text-16px sm:text-[16px] md:text-[18px] lg:text-[18px] xl:text-[18px] 2xl:text-[18px]  font-medium font-hiragino">
                  {item.title}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <div className="text-center text-xs text-gray-400 mt-2">Drag with mouse or swipe with finger</div>
      </div>

      {/* CTA Button */}
      {/* <button className="mt-16 bg-[#D32F2F] hover:bg-red-700 text-white text-lg px-12 py-3 rounded-md transition font-hiragino">
        Learn More
      </button> */}
    </section>
  );
}
