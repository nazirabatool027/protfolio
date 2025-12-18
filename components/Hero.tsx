"use client";

import React from "react";
import Image from "next/image";
import { Github, Linkedin, Facebook, Twitter, Instagram } from "lucide-react";
import AnimatedHeadline from "./AnimatedHeadline"; // Make sure this path is correct

const HeroSection = () => {
  return (
    <section className="relative min-h-screen w-full bg-[#0a0a0a] flex items-center overflow-hidden">
      
      {/* Background Section */}
      <div className="absolute inset-0 flex flex-col md:flex-row">
        {/* Left: Optional decorative code can be added here */}

        {/* Right: Hero Image */}
        <div className="relative w-full md:w-1/2 h-full">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent z-10" />
          <Image
            src="/images/photo.png" // Ensure this image exists in the public folder
            alt="Hero Portrait"
            fill
            className="object-cover grayscale"
            priority
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 container mx-auto px-6 text-center">
        <h1 className="text-6xl md:text-9xl font-bold text-white mb-4 tracking-tighter">
          Nazira Batool
        </h1>
        
        {/* Animated Headline */}
        <AnimatedHeadline />
      </div>

      {/* Left Sidebar: Language Switcher */}
      <div className="absolute left-10 bottom-10 z-20 hidden lg:flex flex-col gap-8 text-[10px] font-bold tracking-[0.2em] text-gray-500">
        <button className="hover:text-white transition -rotate-90 origin-left">ENG</button>
        <button className="hover:text-white transition -rotate-90 origin-left">JAP</button>
      </div>

      {/* Right Sidebar: Social Icons */}
      <div className="absolute right-10 bottom-10 z-20 flex flex-col gap-6 text-gray-400">
        <Twitter size={18} className="hover:text-emerald-400 cursor-pointer transition" />
        <Facebook size={18} className="hover:text-emerald-400 cursor-pointer transition" />
        <Linkedin size={18} className="hover:text-emerald-400 cursor-pointer transition" />
        <Github size={18} className="hover:text-emerald-400 cursor-pointer transition" />
        <Instagram size={18} className="hover:text-emerald-400 cursor-pointer transition" />
      </div>
    </section>
  );
};

export default HeroSection;
