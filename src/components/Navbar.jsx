// import React from "react";

// const Navbar = () => {
//   return (
//     <nav className="fixed w-full bg-white shadow-md p-4 flex justify-between items-center z-50">
//       <h1 className="font-bold text-xl">Kajal Jansari</h1>
//       <ul className="flex space-x-6">
//         <li><a href="#hero" className="hover:text-blue-500">Home</a></li>
//         <li><a href="#about" className="hover:text-blue-500">About</a></li>
//         <li><a href="#projects" className="hover:text-blue-500">Projects</a></li>
//         <li><a href="#skills" className="hover:text-blue-500">Skills</a></li>
//         <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
//         <li><DarkModeToggle /></li>
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Left aligned */}
          <div className="flex-shrink-0">
            <div className="h-12 flex items-center justify-center">
              <span className="text-black-600 font-semibold font-kanit text-[28px]">Kajal Jansari</span>
            </div>
          </div>

          {/* Desktop Navigation - Right aligned with spacing */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <a
                href="#projects"
                className="text-black-600 hover:text-gray-900 px-3 py-2 text-base font-semibold font-kanit text-[20px] transition-colors duration-200"
              >
                Project
              </a>
              <a
                href="#about"
                className="text-black-600 hover:text-gray-900 px-3 py-2 text-base font-semibold font-kanit text-[20px] transition-colors duration-200"
              >
                About
              </a>
              <a
                href="#services"
                className="text-black-600 hover:text-gray-900 px-3 py-2 text-base font-semibold font-kanit text-[20px] transition-colors duration-200"
              >
                Services
              </a>
              <a
                href="#industries"
                className="text-black-600 hover:text-gray-900 px-3 py-2 text-base font-semibold font-kanit text-[20px] transition-colors duration-200"
              >
                Industries
              </a>
              <button 
              className="bg-[#DA2C38] hover:bg-[#b8242f] text-white px-6 py-2 rounded-md text-base font-semibold font-kanit text-[20px] transition-colors duration-200 shadow-sm"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {/* Hamburger icon */}
              <svg
                className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              {/* Close icon */}
              <svg
                className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
             <a
              href="#projects"
              className="text-gray-700 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Project
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#service"
              className="text-gray-700 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Service
            </a>
            <a
              href="#industries"
              className="text-gray-700 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Industries
            </a>
            <button 
              className="w-full bg-[#DA2C38] hover:bg-[#b8242f] text-white px-4 py-2 rounded-md text-base font-semibold font-kanit text-[20px] transition-colors duration-200 shadow-sm  mt-2"

              // className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-base font-medium transition-colors duration-200 shadow-sm mt-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;