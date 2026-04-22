"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Github,
  Linkedin,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";
import AnimatedHeadline from "./AnimatedHeadline";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen w-full bg-[#0a0a0a] flex items-center overflow-hidden">
      
      {/* Background */}
      <div className="absolute inset-0 flex flex-col md:flex-row">
        {/* Right Image */}
        <div className="relative w-full md:w-1/2 h-full ml-auto">
          <div className="absolute inset-0 bg-gradient-to-l from-black via-black/60 to-transparent z-10" />
          <Image
            src="/images/photo.png"
            alt="Nazira Batool – Frontend Developer"
            fill
            className="object-cover grayscale"
            priority
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 md:px-12 text-center md:text-left">
        <p className="text-emerald-400 uppercase tracking-[0.3em] text-sm mb-4">
          Frontend Developer
        </p>

        <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tight">
          Nazira <span className="text-emerald-400">Batool</span>
        </h1>

        {/* Animated headline */}
        <AnimatedHeadline />

        <p className="max-w-xl mx-auto md:mx-0 mt-6 text-gray-400 text-lg leading-relaxed">
          I build modern, responsive, and animated web applications using
          React, Next.js, and Tailwind CSS.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <Link
            href="/contact"
            className="px-8 py-3 rounded-full bg-emerald-500 text-black font-semibold hover:bg-emerald-400 transition"
          >
            Hire Me
          </Link>

          <Link
            href="/work"
            className="px-8 py-3 rounded-full border border-gray-600 text-white hover:border-emerald-400 hover:text-emerald-400 transition"
          >
            View Work
          </Link>
        </div>
      </div>

      {/* Left Side Text */}
      <div className="absolute left-8 bottom-10 z-20 hidden lg:flex flex-col gap-8 text-[11px] font-bold tracking-[0.3em] text-gray-500">
        <span className="-rotate-90 origin-left">AVAILABLE FOR FREELANCE</span>
      </div>

      {/* Social Icons */}
      <div className="absolute right-8 bottom-10 z-20 flex flex-col gap-6 text-gray-400">
        <a href="https://twitter.com" target="_blank">
          <Twitter size={18} className="hover:text-emerald-400 transition" />
        </a>
        <a href="https://facebook.com" target="_blank">
          <Facebook size={18} className="hover:text-emerald-400 transition" />
        </a>
        <a href="https://linkedin.com" target="_blank">
          <Linkedin size={18} className="hover:text-emerald-400 transition" />
        </a>
        <a href="https://github.com" target="_blank">
          <Github size={18} className="hover:text-emerald-400 transition" />
        </a>
        <a href="https://instagram.com" target="_blank">
          <Instagram size={18} className="hover:text-emerald-400 transition" />
        </a>
      </div>
    </section>
    
  );
};

export default HeroSection;
