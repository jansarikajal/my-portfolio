import { FaMobileAlt, FaGlobe } from 'react-icons/fa';
import { FiCheckCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';

const services = [
  {
    icon: <FaMobileAlt className="text-black" size={32} />,
    title: 'App Development',
    description:
      'malesuada nunc lacus velit vitae egestas i.Lorem ipsum dolor sit amet consectetur adipiscing elit lectus etiam malesuada nunc lacus velit vitae egestas',
    technologies: ['React Native', 'React Native', 'React Native', 'React Native', 'React Native'],
  },
  {
    icon: <FaGlobe className="text-black" size={32} />,
    title: 'Web Development',
    description:
      'malesuada nunc lacus velit vitae egestas i.Lorem ipsum dolor sit amet consectetur adipiscing elit lectus etiam malesuada nunc lacus velit vitae egestas',
    technologies: ['React Native', 'React Native', 'React Native', 'React Native', 'React Native'],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Services() {
  return (
    <section className="py-8 sm:py-12 md:py-16 px-2 sm:px-4">
      <h2 className="font-hiragino font-medium text-[28px] sm:text-[36px] md:text-[48px] lg:text-[56px] xl:text-[64px] leading-[100%] text-center mb-8 sm:mb-10">
        Services & Expertise
      </h2>
      <div className="flex flex-col md:flex-row md:flex-wrap gap-6 sm:gap-8 justify-center items-stretch overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.4, delay: index * 0.2 }}
            className="bg-white rounded-xl shadow-md p-4 sm:p-6 w-full sm:max-w-sm md:max-w-md lg:max-w-lg min-w-[260px] flex-shrink-0"
          >
            <div className="mb-4">{service.icon}</div>
            <h3
              className="font-medium text-[20px] sm:text-[24px] md:text-[32px] leading-[100%] tracking-[0] text-black font-hiragino mb-2"
              style={{ verticalAlign: 'middle' }}
            >{service.title}</h3>
            <p
              className="font-medium text-[14px] sm:text-[16px] md:text-[20px] leading-[100%] tracking-[0] text-black font-hiragino mb-4"
              style={{ verticalAlign: 'middle' }}
            >{service.description}</p>
            <ul className="space-y-2 mb-4 text-left">
              {service.technologies.map((tech, idx) => (
                <li
                  key={idx}
                  className="flex items-center font-medium text-[12px] sm:text-[15px] md:text-[16px] leading-[100%] tracking-[0] font-hiragino"
                  style={{ verticalAlign: 'middle', color: '#3A3838' }}
                >
                  <FiCheckCircle className="text-black mr-2" /> {tech}
                </li>
              ))}
            </ul>
            <button className="w-full bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition">
              Learn More
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// import { FaMobileAlt, FaGlobe } from 'react-icons/fa';
// import { FiCheckCircle } from 'react-icons/fi';
// import { motion } from 'framer-motion';

// const services = [
//   {
//     icon: <FaMobileAlt className="text-black" size={32} />,
//     title: 'App Development',
//     description:
//       'malesuada nunc lacus velit vitae egestas i.Lorem ipsum dolor sit amet consectetur adipiscing elit lectus etiam malesuada nunc lacus velit vitae egestas',
//     technologies: ['React Native', 'React Native', 'React Native', 'React Native', 'React Native'],
//   },
//   {
//     icon: <FaGlobe className="text-black" size={32} />,
//     title: 'Web Development',
//     description:
//       'malesuada nunc lacus velit vitae egestas i.Lorem ipsum dolor sit amet consectetur adipiscing elit lectus etiam malesuada nunc lacus velit vitae egestas',
//     technologies: ['React Native', 'React Native', 'React Native', 'React Native', 'React Native'],
//   },
// ];

// const cardVariants = {
//   hidden: { opacity: 0, y: 30 },
//   visible: { opacity: 1, y: 0 },
// };

// export default function Services() {
//   return (
//     <section className="py-8 sm:py-12 md:py-16 px-2 sm:px-4">
//       <h2
//         className="font-hiragino font-medium text-[28px] sm:text-[36px] md:text-[48px] lg:text-[56px] xl:text-[64px] leading-[100%] text-center mb-8 sm:mb-10"
//       >
//         Services & Expertise
//       </h2>

//       <div className="flex flex-col md:flex-row md:flex-wrap gap-6 sm:gap-8 justify-center items-stretch overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
//         {services.map((service, index) => (
//           <motion.div
//             key={index}
//             variants={cardVariants}
//             initial="hidden"
//             animate="visible"
//             transition={{ duration: 0.4, delay: index * 0.2 }}
//             className="bg-white rounded-xl shadow-md p-4 sm:p-6 w-full sm:max-w-sm md:max-w-md lg:max-w-lg min-w-[260px] flex-shrink-0"
//           >
//             <div className="mb-4">{service.icon}</div>

//             {/* Title */}
//             <h3
//               className="font-medium text-[20px] sm:text-[24px] md:text-[32px] leading-[100%] tracking-[0] text-black font-hiragino mb-2"
//               style={{ verticalAlign: 'middle' }}
//             >
//               {service.title}
//             </h3>

//             {/* Description */}
//             <p
//               className="font-medium text-[14px] sm:text-[16px] md:text-[20px] leading-[100%] tracking-[0] text-black font-hiragino mb-4"
//               style={{ verticalAlign: 'middle' }}
//             >
//               {service.description}
//             </p>

//             {/* Technology List */}
//             <ul className="space-y-2 mb-4 text-left">
//               {service.technologies.map((tech, idx) => (
//                 <li
//                   key={idx}
//                   className="flex items-center font-medium text-[12px] sm:text-[15px] md:text-[16px] leading-[100%] tracking-[0] font-hiragino"
//                   style={{ verticalAlign: 'middle', color: '#3A3838' }}
//                 >
//                   <FiCheckCircle className="text-black mr-2" /> {tech}
//                 </li>
//               ))}
//             </ul>

//             {/* Button */}
//             <button className="w-full bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition">
//               Learn More
//             </button>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// }

