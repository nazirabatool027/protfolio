import React from 'react';
import Image from 'next/image';
import { ExternalLink, Search } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  link: string;
}

const WorkPage = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "Creative Agency Website",
      category: "Web Design",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500&auto=format&fit=crop",
      link: "#"
    },
    {
      id: 2,
      title: "Mobile Finance App",
      category: "Mobile App",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=500&auto=format&fit=crop",
      link: "#"
    },
    {
      id: 3,
      title: "E-Commerce Platform",
      category: "Full Stack",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=500&auto=format&fit=crop",
      link: "#"
    },
    {
      id: 4,
      title: "Minimalist Portfolio",
      category: "UI/UX Design",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=500&auto=format&fit=crop",
      link: "#"
    },
    {
      id: 5,
      title: "SaaS Dashboard",
      category: "Development",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=500&auto=format&fit=crop",
      link: "#"
    },
    {
      id: 6,
      title: "Brand Identity",
      category: "Graphic Design",
      image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=500&auto=format&fit=crop",
      link: "#"
    }
  ];

  return (
    <section className="bg-[#0b0b0b] text-white py-20 px-6 md:px-20 min-h-screen">
      <div className=" mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-16">
          <p className="text-gray-500 text-sm uppercase tracking-widest mb-2">Showcasing some of my best work</p>
          <h2 className="text-5xl font-extrabold mb-4">Portfolio</h2>
          <div className="flex justify-center items-center gap-1">
            <div className="h-0.75 w-12 bg-emerald-500"></div>
            <div className="h-0.75 w-2 bg-emerald-500"></div>
          </div>
        </div>

        {/* --- CATEGORY FILTERS (Optional Visual) --- */}
        <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm font-semibold uppercase tracking-tighter">
          <button className="text-emerald-500 border-b-2 border-emerald-500 pb-1">All</button>
          <button className="text-gray-400 hover:text-white transition">Web Design</button>
          <button className="text-gray-400 hover:text-white transition">Mobile Apps</button>
          <button className="text-gray-400 hover:text-white transition">Creative</button>
        </div>

        {/* --- PROJECTS GRID --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden bg-[#111111] rounded-sm">
              
              {/* Image Container */}
              <div className="relative h-64 w-full overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a href={project.link} className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-black hover:bg-emerald-400 transition">
                    <ExternalLink size={20} />
                  </a>
                  <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:bg-gray-200 transition">
                    <Search size={20} />
                  </button>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6 border-b-2 border-transparent group-hover:border-emerald-500 transition-all">
                <span className="text-emerald-500 text-xs font-bold uppercase tracking-widest">{project.category}</span>
                <h4 className="text-xl font-bold mt-1 group-hover:text-emerald-400 transition-colors">{project.title}</h4>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WorkPage;