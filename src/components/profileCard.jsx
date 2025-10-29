import React from "react";
import profileImg from "../assets/images/profile.png"; 

const ProfileCard = () => {
  return (
    <section id="ProfileCard" className="bg-gradient-to-br from-indigo-100 to-purple-100 py-16 md:py-24">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-16 px-6 sm:px-10 md:px-20 lg:px-32">
        
        <div className="flex-1 text-center md:text-left">
          <p className="text-sm sm:text-base font-semibold text-violet-500 mb-2">
            Hello, I’m Galuh Farida Sihmawardi
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-800 mb-4 leading-tight">
            Creative Designer & <br /> Frontend Developer
          </h1>

          <p className="text-gray-600 text-base sm:text-lg mb-6 max-w-xl mx-auto md:mx-0">
            Passionate in creating beautiful and functional digital experiences. 
            I love blending creativity with technology to make impactful solutions 
            for users and brands.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-6">
            <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-md hover:shadow-lg hover:opacity-90 transition">
              <a href="#portfolio">See My Work</a>
            </button>
            <button className="px-6 py-3 border-2 border-indigo-500 text-indigo-500 rounded-full hover:bg-indigo-50 transition">
              <a href="#contact">Contact Me</a>
            </button>
          </div>

          <div className="flex justify-center md:justify-start space-x-6 text-gray-600 text-2xl">
            <a href="https://www.instagram.com/galuh_fa02/" className="hover:text-pink-500 transition">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://github.com/farida0275" className="hover:text-gray-900 transition">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/galuh-farida-sihmawardi-a5aa0b374" className="hover:text-blue-700 transition">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>

        <div className="flex-1 flex justify-center relative">
          <div className="relative w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 lg:w-72 lg:h-72">
            <div className="absolute -top-6 -left-6 w-52 h-52 bg-gradient-to-tr from-pink-400 to-purple-400 rounded-full opacity-30 blur-2xl"></div>
            <img
              src={profileImg}
              alt="Profile"
              className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-white relative z-10"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileCard;
