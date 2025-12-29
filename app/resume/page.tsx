"use client";

import React from "react";
import {
  Code,
  Braces,
  Layout,
  Github,
  Sparkles,
} from "lucide-react";

interface TimelineItemProps {
  title: string;
  place: string;
  desc: string;
}

interface SkillProps {
  name: string;
  level: number;
  icon: React.ElementType;
}

const ResumePage = () => {
  const education: TimelineItemProps[] = [
    {
      title: "BS in Information Technology (Ongoing)",
      place: "Virtual University of Pakistan",
      desc:
        "Currently pursuing a Bachelor’s degree in Information Technology with a focus on software development, web technologies, and modern IT concepts.",
    },
    {
      title: "Diploma in Artificial Intelligence",
      place: "University of Baltistan, Skardu",
      desc:
        "Completed a one-year diploma covering Python basics, AI concepts, and problem-solving fundamentals.",
    },
    {
      title: "HSSC (Intermediate)",
      place: "Board of Intermediate Education",
      desc:
        "Completed higher secondary education with a strong interest in technology and computer science.",
    },
  ];

  const experience: TimelineItemProps[] = [
    {
      title: "Frontend Developer",
      place: "Digital Pine • 2024 – Present",
      desc:
        "Building responsive and modern web interfaces using React, Next.js, and Tailwind CSS. Focused on clean UI, reusable components, and performance.",
    },
    {
      title: "Frontend Developer Intern",
      place: "Intouch • Internship",
      desc:
        "Worked on frontend layouts using HTML, CSS, and JavaScript. Learned real-world workflows and UI optimization.",
    },
    {
      title: "Frontend Developer Intern",
      place: "Digital Pine • Internship",
      desc:
        "Assisted in UI development, bug fixing, and converting designs into functional frontend components.",
    },
  ];

  const skills: SkillProps[] = [
    { name: "HTML5 / CSS3", level: 95, icon: Layout },
    { name: "JavaScript (ES6+)", level: 90, icon: Braces },
    { name: "React.js", level: 88, icon: Code },
    { name: "Next.js", level: 82, icon: Sparkles },
    { name: "Tailwind CSS", level: 92, icon: Layout },
    { name: "Framer Motion", level: 75, icon: Sparkles },
    { name: "Git & GitHub", level: 80, icon: Github },
  ];

  return (
    <div className="bg-[#0b0b0b] text-white min-h-screen">
      <section className="py-24 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">

          {/* HEADER */}
          <div className="text-center mb-24">
            <p className="text-gray-500 text-sm uppercase tracking-[0.3em] mb-3">
              My Professional Background
            </p>
            <h2 className="text-5xl font-extrabold mb-5">
              Resume
            </h2>
            <div className="flex justify-center items-center gap-1">
              <div className="h-[3px] w-12 bg-emerald-500"></div>
              <div className="h-[3px] w-2 bg-emerald-500"></div>
            </div>
          </div>

          {/* EDUCATION & EXPERIENCE */}
          <div className="grid md:grid-cols-2 gap-16 mb-28">
            <div>
              <h3 className="text-2xl font-bold mb-12">Education</h3>
              {education.map((item, index) => (
                <TimelineCard key={index} {...item} />
              ))}
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-12">Experience</h3>
              {experience.map((item, index) => (
                <TimelineCard key={index} {...item} />
              ))}
            </div>
          </div>

          {/* SKILLS */}
          <div className="mt-32">
            <h2 className="text-4xl font-bold mb-14">
              Technical Skills
            </h2>

            <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
              {skills.map((skill, index) => {
                const Icon = skill.icon;

                return (
                  <div
                    key={index}
                    className="bg-[#111111] p-6 rounded-lg hover:bg-[#161616] transition"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 flex items-center justify-center bg-emerald-500/10 rounded-md">
                          <Icon size={20} className="text-emerald-400" />
                        </div>
                        <span className="font-semibold">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-gray-400 text-sm">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="h-2 w-full bg-[#1a1a1a] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

const TimelineCard = ({ title, place, desc }: TimelineItemProps) => (
  <div className="relative pl-8 pb-12 border-l border-gray-800 last:pb-0">
    <div className="absolute -left-2 top-0">
      <div className="w-4 h-4 bg-emerald-500 rounded-sm rotate-45 flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-[#0b0b0b] rounded-full"></div>
      </div>
    </div>

    <div className="bg-[#111111] p-8 -mt-2 hover:bg-[#161616] transition">
      <h4 className="text-xl font-bold mb-1">{title}</h4>
      <span className="text-gray-500 text-sm block mb-4">
        {place}
      </span>
      <p className="text-gray-400 text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  </div>
);

export default ResumePage;
