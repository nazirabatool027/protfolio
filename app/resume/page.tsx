import React from 'react';
import { Play } from 'lucide-react';

// TypeScript Interface define ki hai errors khatam karne ke liye
interface TimelineItemProps {
  title: string;
  place: string;
  desc: string;
}

const ResumePage = () => {
  const education: TimelineItemProps[] = [
    { title: "Computer Science", place: "Cambridge University / 2004 - 2007", desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quo repudiandae." },
    { title: "Bachelor Degree", place: "University of Tokyo / 2008 - 2010", desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quo repudiandae." },
    { title: "Master Degree", place: "Harvard University / 2012 - 2015", desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quo repudiandae." },
  ];

  const experience: TimelineItemProps[] = [
    { title: "Software Engineer", place: "Adobe / 2015 - 2017", desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quo repudiandae." },
    { title: "Back-End Developer", place: "Google / 2017 - 2018", desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quo repudiandae." },
    { title: "UI/UX Designer", place: "Discord / 2019 - Present", desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quo repudiandae." },
  ];

  const skills = [
    { name: "HTML/CSS", level: 95 },
    { name: "Web Design", level: 80 },
    { name: "JavaScript", level: 90 },
    { name: "React JS", level: 85 },
    { name: "Next JS", level: 75 },
    { name: "Tailwind CSS", level: 92 },
  ];

  return (
    <div className="bg-[#0b0b0b] text-white min-h-screen">
      <section className="py-20 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-gray-500 text-sm uppercase tracking-widest mb-2">Check out my Resume</p>
            <h2 className="text-5xl font-extrabold mb-4">Resume</h2>
            <div className="flex justify-center items-center gap-1">
              {/* h-[3px] ko h-0.75 mein badal diya */}
              <div className="h-0.75 w-12 bg-emerald-500"></div>
              <div className="h-0.75 w-2 bg-emerald-500"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-24">
            <div>
              <h3 className="text-2xl font-bold mb-10">Education</h3>
              <div className="space-y-0">
                {education.map((item, index) => <TimelineCard key={index} {...item} />)}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-10">Experience</h3>
              <div className="space-y-0">
                {experience.map((item, index) => <TimelineCard key={index} {...item} />)}
              </div>
            </div>
          </div>

          <div className="mt-32">
            <h2 className="text-4xl font-bold mb-12">My Skills</h2>
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-8">
              {skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-gray-400">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#1a1a1a] rounded-full">
                    <div className="h-full bg-emerald-500" style={{ width: `${skill.level}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Office Tour Section with Fixed Tailwind Classes */}
     
    </div>
  );
};

// Fixed Props types for TimelineCard
const TimelineCard = ({ title, place, desc }: TimelineItemProps) => (
  <div className="relative pl-8 pb-10 border-l border-gray-800 last:pb-0">
    {/* -left-[9px] ko -left-2.25 mein badal diya */}
    <div className="absolute -left-2.25 top-0">
       <div className="w-4 h-4 bg-emerald-500 rounded-sm rotate-45 flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-[#0b0b0b] rounded-full"></div>
       </div>
    </div>
    <div className="bg-[#111111] p-8 -mt-2 hover:bg-[#161616] transition-all">
      <h4 className="text-xl font-bold mb-1">{title}</h4>
      <span className="text-gray-500 text-sm block mb-4">{place}</span>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default ResumePage;