import React from "react";
import photo from "../assets/images/about.jpg";

const AboutSection = () => {
  return (
    <section className="bg-gray-50 py-16 md:py-24" id="about">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16 px-6 md:px-12">
        
        <div className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-[2rem] shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
          <img
            src={photo}
            alt="Photo About"
            className="w-full h-full object-cover rounded-[2rem]"
          />
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
            About Me
          </h2>
          
          <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
            Hi! I’m <span className="font-semibold text-gray-800">Galuh Farida Sihmawardi</span>, 
            a dedicated Computer Science student at Universitas Negeri Surabaya specializing in 
             Full-Stack Web Development
            I’m passionate about creating elegant, user-focused digital solutions that blend design aesthetics 
            with efficient backend logic. My approach combines creativity, technical precision, and 
            empathy — transforming ideas into impactful digital products.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-8">
            {["UI/UX Design", "Web Development", "Branding", "Motion Graphics"].map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 text-sm font-medium bg-purple-100 text-purple-600 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>

          <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-md hover:shadow-lg hover:opacity-90 transition flex items-center gap-2 mx-auto md:mx-0">
            <i className="fa-solid fa-paper-plane"></i>
            Let’s Connect
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
