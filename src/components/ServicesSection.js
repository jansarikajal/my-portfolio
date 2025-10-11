import tickCircleIcon from '../assets/tickCircleIcon.png';
import { motion } from 'framer-motion';
import webIcon from '../assets/webIcon.png'
import mobileIcon from '../assets/mobileIcon.png'


const services = [
  {
    icon: <img src={mobileIcon} alt="Web Icon" className="w-[52px] h-[52px]" />,
    title: 'App Development',
    description:
      'malesuada nunc lacus velit vitae egestas i.Lorem ipsum dolor sit amet consectetur adipiscing elit lectus etiam malesuada nunc lacus velit vitae egestas',
    technologies: ['React Native', 'React Native', 'React Native', 'React Native', 'React Native'],
  },
  {
    icon: <img src={webIcon} alt="Web Icon" className="w-[52px] h-[52px]" />,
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
    <section id="services" className="flex flex-col items-center px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-32 mb-[57px]">
      {/* // className="py-8 sm:py-12 md:py-16 px-2 sm:px-4" */}
  <h2 className="text-[28px] sm:text-[28px] md:text-[36px] lg:text-[36px] xl:text-[36px] 2xl:text-[63px] font-medium mb-6 font-hiragino text-center">
    {/* sm:mb-10 md:mb-[40px] lg:mb-[56px] xl:mb-[86px] 2xl:mb-[86px]  */}
        Services & Expertise
      </h2>
      <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 w-[100%]">
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.4, delay: index * 0.2 }}
            className="bg-white rounded-xl shadow-md p-4 sm:p-6 w-full w-[100%] sm:w-[100%] md:w-[50%] min-w-[260px] flex-shrink-0"
          >
            <div className="mb-4">{service.icon}</div>
            <h3
              className="font-medium text-[20px] text-20px sm:text-[20px] md:text-[20px] lg:text-[24px] xl:text-[28px] 2x:-text-[32px] leading-[100%] tracking-[0] text-black font-hiragino mb-6"
              style={{ verticalAlign: 'middle' }}
            >{service.title}</h3>
            <p
              className="font-regular text-[16px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[20px] 2xl-text-[20px] leading-[100%] tracking-[0] text-black font-hiragino mb-6"
              style={{ verticalAlign: 'middle' }}
            >{service.description}</p>
            <ul className="space-y-2 mb-4 text-left">
              {service.technologies.map((tech, idx) => (
                <li
                  key={idx}
                  className="flex items-center font-medium text-[12px] sm:text-[15px] md:text-[16px] leading-[100%] tracking-[0] font-hiragino"
                  style={{ verticalAlign: 'middle', color: '#3A3838' }}
                >
                  <img src={tickCircleIcon} alt="Tick" className="w-5 h-5 mr-2" /> {tech}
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

