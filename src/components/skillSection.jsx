import React from "react";

const skills = [
  {
    title: "UI/UX Design",
    description: "Figma, Adobe XD, Sketch",
    icon: "text-pink-500 fa-solid fa-pen-nib",
    bg: "from-pink-200 to-purple-200",
  },
  {
    title: "Frontend Dev",
    description: "React, Vue, Tailwind",
    icon: "fa-solid fa-code",
    bg: "from-indigo-200 to-blue-200",
  },
  {
    title: "Branding",
    description: "Logo, Identity, Print",
    icon: "text-orange-500 fa-solid fa-bullhorn",
    bg: "from-yellow-200 to-orange-200",
  },
  {
    title: "Motion Graphic",
    description: "After Effects, Lottie",
    icon: "fa-solid fa-bolt",
    bg: "from-purple-200 to-indigo-200",
  },
];

const SkillSection = () => {
  return (
    <section className="bg-white py-20" id="skills">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-12">
          My Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`p-8 rounded-2xl shadow-md bg-gradient-to-br ${skill.bg} hover:shadow-xl transition`}
            >
              <div className="text-center text-3xl text-indigo-600 mb-4">
                <i className={skill.icon}></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {skill.title}
              </h3>
              <p className="text-gray-600 text-sm">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillSection;
