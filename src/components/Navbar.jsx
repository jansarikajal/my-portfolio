import React from "react";
import DarkModeToggle from "./DarkModeToggle";

const Navbar = () => {
  return (
    <nav className="fixed w-full bg-white dark:bg-gray-900 shadow-md p-4 flex justify-between items-center z-50">
      <h1 className="font-bold text-xl text-gray-900 dark:text-white">Kajal Jansari</h1>
      <ul className="flex space-x-6 items-center">
        <li><a href="#hero" className="hover:text-blue-500">Home</a></li>
        <li><a href="#about" className="hover:text-blue-500">About</a></li>
        <li><a href="#projects" className="hover:text-blue-500">Projects</a></li>
        <li><a href="#skills" className="hover:text-blue-500">Skills</a></li>
        <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
        <li><DarkModeToggle /></li>
      </ul>
    </nav>
  );
};

export default Navbar;
