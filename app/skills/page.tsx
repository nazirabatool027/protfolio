import React from 'react';
import Image from 'next/image';

// TypeScript Interface for Skill Item
interface Skill {
  name: string;
  icon: string;
}

const SkillsPage = () => {
  const skills: Skill[] = [
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original-wordmark.svg" },
  
    { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  
  ];

  return (
    <section className="bg-[#0b0b0b] text-white py-20 px-6 md:px-20 min-h-screen">
      <div className="max-w-6xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-16">
          <p className="text-gray-500 text-sm uppercase tracking-widest mb-2">My technical stack</p>
          <h2 className="text-5xl font-extrabold mb-4">My Skills</h2>
          <p className="text-gray-400 mb-6">Here are some of the technologies and tools I work with:</p>
          <div className="flex justify-center items-center gap-1">
            <div className="h-0.75 w-12 bg-emerald-500"></div>
            <div className="h-0.75 w-2 bg-emerald-500"></div>
          </div>
        </div>

        {/* --- SKILLS GRID --- */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className="group bg-[#111111] p-8 rounded-sm border border-transparent hover:border-emerald-500 transition-all duration-300 flex flex-col items-center justify-center text-center"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 mb-4 relative  group-hover:grayscale-0 transition-all duration-300">
                <img 
                  src={skill.icon} 
                  alt={skill.name} 
                  className="w-full h-full object-contain"
                />
              </div>
              
              {/* Skill Name */}
              <h4 className="text-lg font-bold group-hover:text-emerald-500 transition-colors">
                {skill.name}
              </h4>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SkillsPage;