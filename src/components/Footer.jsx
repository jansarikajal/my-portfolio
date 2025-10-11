// import React from "react";

// const Footer = () => {
//   return (
//     <footer className="bg-white dark:bg-gray-900 py-6 text-center border-t dark:border-gray-700 text-gray-900 dark:text-white">
//       <p>© 2025 Kajal Jansari. All rights reserved.</p>
//     </footer>
//   );
// };

// export default Footer;
// src/components/Footer.jsx

import footerIcon from '../assets/footer_icon.png'
export default function Footer() {
  return (
    <footer className="bg-black py-16 px-6 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row justify-between items-center">
        {/* Left content */}
        <div className="mb-10 md:mb-0 text-left">
          <h2 className="text-[18px] md:text-[26px] 2xl:text-[64px] text-white font-medium mb-2 font-hiragino">Let’s work together!</h2>
          <p className="mb-6  text-[16px] md:text-[20px] 2xl:text-[36px] text-white font-regular font-hiragino">jansarikajal17091995@gmail.com</p>

          <h3 className="text-[18px] md:text-[26px] 2xl:text-[64px] text-white font-medium mb-1 font-hiragino">Quick Links</h3>
          <div className="flex flex-wrap gap-4 mb-4">
            <a href="#about" className="text-white underline hover:text-blue-400 text-[16px] md:text-[20px] 2xl:text-[36px]  font-regular font-hiragino">About</a>
            <a href="#service" className="text-white underline hover:text-blue-400 text-[16px] md:text-[20px] 2xl:text-[36px] font-regular font-hiragino">Service</a>
            <a href="#project" className="text-white underline hover:text-blue-400 text-[16px] md:text-[20px] 2xl:text-[36px]  font-regular font-hiragino">Project</a>
            <a href="#industries" className="text-white underline hover:text-blue-400 text-[16px] md:text-[20px] 2xl:text-[36px]  font-regular font-hiragino">Industries</a>
            <a href="#contact" className="text-white underline hover:text-blue-400 text-[16px] md:text-[20px] 2xl:text-[36px]  font-regular font-hiragino">Contact</a>
          </div>

          <h3 className="text-[18px] md:text-[26px] 2xl:text-[64px] text-white font-medium mb-1 font-hiragino">Socials</h3>
          <a
            href="https://www.linkedin.com/in/jansari-kajal-915532152"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-[16px] md:text-[20px] 2xl:text-[36px] text-white font-regular underline hover:text-blue-500 font-hiragino"
          >
            LinkedIn
          </a>
        </div>

        {/* Right image/avatar */}
        <div className="bg-white rounded-full m-2 p-2 w-24 h-24 flex items-center justify-center">
          <img
            src={footerIcon}
            alt="Avatar"
            className="w-16 h-16"
          />
        </div>
      </div>
    </footer>
  );
}
