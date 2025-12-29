"use client";

import React from "react";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  live: string;
}

const WorkPage = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "Travel Tour Website",
      category: "React / Tailwind",
      image: "/images/pro1.png",
      live: "https://traveltour-eight.vercel.app/",
    },
    {
      id: 2,
      title: "Food Ordering Website",
      category: "React Project",
      image: "/images/pro.png",
      live: "https://foodie-sigma-sooty.vercel.app/",
    },
    {
      id: 3,
      title: "Smart Watch Landing Page",
      category: "UI / Frontend",
      image: "/images/pro3.png",
      live: "https://smart-watch-nine.vercel.app/",
    },
    {
      id: 4,
      title: "Food Zone Website",
      category: "React / UI",
      image: "/images/pro8.png",
      live: "https://food-zone-orcin.vercel.app/",
    },
    {
      id: 5,
      title: "Personal Portfolio",
      category: "Next.js / Tailwind",
      image: "/images/pro7.png",
      live: "https://protfolio-amber-eight.vercel.app/",
    },
     {
      id: 6,
      title: "E-Commerce Shopping Website",
      category: "Next.js / React",
      image: "/images/pro5.png", // image public/projects folder me rakho
      live: "https://shopping-dq7t.vercel.app/",
    },
  ];

  return (
    <section className="bg-[#0b0b0b] text-white py-24 px-6 md:px-20 min-h-screen">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-20">
          <p className="text-gray-500 text-sm uppercase tracking-[0.3em] mb-3">
            My Recent Work
          </p>
          <h2 className="text-5xl font-extrabold mb-5">Portfolio</h2>
          <div className="flex justify-center items-center gap-1">
            <div className="h-[3px] w-12 bg-emerald-500"></div>
            <div className="h-[3px] w-2 bg-emerald-500"></div>
          </div>
        </div>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-[#111111] overflow-hidden rounded-sm"
            >
              {/* IMAGE */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-100"
                />

                {/* HOVER OVERLAY */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <a
                    href={project.live}
                    target="_blank"
                    className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-black hover:bg-emerald-400 transition"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* INFO */}
              <div className="p-6 border-b-2 border-transparent group-hover:border-emerald-500 transition">
                <span className="text-emerald-500 text-xs font-bold uppercase tracking-widest">
                  {project.category}
                </span>
                <h4 className="text-xl font-bold mt-2 group-hover:text-emerald-400 transition">
                  {project.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WorkPage;
