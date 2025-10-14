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
          <h2 className="text-[28px] 2xl:text-[32px] text-white font-medium mb-2 font-hiragino">Let’s work together!</h2>
          <p className="mb-6 text-white text-[16px] 2xl:text-[18px] font-medium font-hiragino">
            <a
              href="mailto:jansarikajal17091995@gmail.com"
              className="hover:underline"
            >
            jansarikajal17091995@gmail.com
          </a></p>

          <h3 className="text-[28px] 2xl:text-[32px] text-white font-medium mb-1 font-hiragino">Quick Links</h3>
          <div className="flex flex-wrap gap-4 mb-4">
            <a href="#about" className="text-white underline hover:text-blue-400 text-[16px] 2xl:text-[18px] font-hiragino">About</a>
            <a href="#services" className="text-white underline hover:text-blue-400 text-[16px] 2xl:text-[18px] font-hiragino">Service</a>
            <a href="#projects" className="text-white underline hover:text-blue-400 text-[16px] 2xl:text-[18px] font-hiragino">Project</a>
            <a href="#industries" className="text-white underline hover:text-blue-400 text-[16px] 2xl:text-[18px] font-hiragino">Industries</a>
            <a href="https://calendly.com/jansarikajal17091995/30min"
              target="_blank"
              rel="noopener noreferrer" className="text-white underline hover:text-blue-400 text-[16px] 2xl:text-[18px] font-hiragino">Contact</a>
          </div>

          <h3 className="text-[28px] 2xl:text-[32px] text-white font-medium mb-1 font-hiragino">Socials</h3>
          <a
            href="https://www.linkedin.com/in/jansari-kajal-915532152"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-[16px] 2xl:text-[18px] font-medium underline hover:text-blue-500 font-hiragino"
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
