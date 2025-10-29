import React from "react";
import portfolioImg1 from "../assets/images/dasboard.png";
import portfolioImg2 from "../assets/images/mobile.png";
import portfolioImg3 from "../assets/images/motion.png";

const projects = [
  {
    title: "Dashboard Web App",
    category: "UI/UX, Frontend",
    image: portfolioImg1,
    label: "UI Design",
    labelColor: "text-blue-600",
  },
  {
    title: "Mobile App Landing",
    category: "Design, Branding",
    image: portfolioImg2,
    label: "Mobile App",
    labelColor: "text-pink-600", 
  },
  {
    title: "Motion Graphic",
    category: "Animation, Branding",
    image: portfolioImg3,
    label: "Animation",
    labelColor: "text-orange-600", 
  },
];


export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-12">
          Portfolio
        </h2>

        <div className="grid w-341 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-224 object-cover"
                />
                <span className={`absolute top-3 right-3 bg-white/80 backdrop-blur-md text-xs font-semibold px-3 py-1 rounded-full shadow-sm ${project.labelColor}`}>
                  {project.label}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500">{project.category}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-medium shadow-md hover:shadow-lg transition-all">
            <i className="fab fa-dribbble mr-2"></i> More on Dribbble
          </button>
        </div>
      </div>
    </section>
  );
}
