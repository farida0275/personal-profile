import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-lg font-bold text-gray-800">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
            <a href="#ProfileCard">MyProfile</a>
          </span>
        </h1>

        <ul className="hidden md:flex space-x-8 text-sm font-medium text-gray-700">
          <li className="hover:text-purple-500 cursor-pointer">
            <a href="#about">About</a>
          </li>
          <li className="hover:text-purple-500 cursor-pointer">
            <a href="#skills">Skills</a>
          </li>
          <li className="hover:text-purple-500 cursor-pointer">
            <a href="#portfolio">Portfolio</a>
          </li>
          <li className="hover:text-purple-500 cursor-pointer">
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <a
          href="#contact"
          className="hidden md:inline bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm shadow hover:opacity-90 transition"
        >
          <i className="fa-solid fa-paper-plane mr-1"></i> Hire Me
        </a>

        <button
          className="md:hidden text-gray-700 text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"}`}></i>
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-100">
          <ul className="flex flex-col items-center space-y-4 py-4 text-sm font-medium text-gray-700">
            <li className="hover:text-purple-500">
              <a href="#about" onClick={() => setIsOpen(false)}>About</a>
            </li>
            <li className="hover:text-purple-500">
              <a href="#skills" onClick={() => setIsOpen(false)}>Skills</a>
            </li>
            <li className="hover:text-purple-500">
              <a href="#portfolio" onClick={() => setIsOpen(false)}>Portfolio</a>
            </li>
            <li className="hover:text-purple-500">
              <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
            </li>
            <li>
              <a
                href="#contact"
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm shadow hover:opacity-90 transition"
                onClick={() => setIsOpen(false)}
              >
                <i className="fa-solid fa-paper-plane mr-1"></i> Hire Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
