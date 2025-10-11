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


import React from "react";
import { motion } from "framer-motion";

const ProjectsSection = () => {
  return (
    <section
    id="projects"
      className="
        px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-32 mb-[57px]
        flex flex-col md:flex-row 
        items-center justify-between 
        gap-12 overflow-hidden
      "
    >
      {/*  // mb-[37px] */}
      {/* Left Text Section */}
      <motion.div
        className="flex-1 max-w-xl text-center md:text-left"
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
          // className="
          //   font-hiragino font-regular 
          //   text-[14px] sm:text-[15px] md:text-[16px] lg:text-[16px] xl:text-[16px] 2xl:text-[24px] 
          //   leading-[1.4] md:leading-[1.3] tracking-normal 
          //   text-black
          // "
          className="text-black max-w-lg mb-6 text-base sm:text-lg md:text-xl font-hiragino font-regular"
        >
          Lorem ipsum dolor sit amet consectetur adipiscing elit lectus etiam
          malesuada nunc lacus velit vitae egestas i. Lorem ipsum dolor sit amet
          consectetur adipiscing elit lectus etiam malesuada nunc lacus velit
          vitae egestas i. Lorem ipsum dolor sit amet consectetur adipiscing
          elit lectus etiam malesuada nunc lacus velit vitae egestas i.
        </p>
      </motion.div>

      {/* Right Image (tilted card) */}
      <motion.div
        className="flex-1 flex justify-center md:justify-end w-full max-w-[550px]"
        initial={{ opacity: 0, rotate: -6, y: 40 }}
        animate={{ opacity: 1, rotate: 0, y: 0 }}
        transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
      >
        <div
          className="
            w-full 
            aspect-[528/481]    /* preserve ratio */
            max-w-[300px] sm:max-w-[320px] md:max-w-[360px] lg:max-w-[420px] xl:max-w-[460px] 2xl:max-w-[528px]
            bg-gray-300 rounded-md shadow-lg 
            rotate-[-3deg] hover:rotate-0 
            transition-transform duration-500
          "
        ></div>
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
