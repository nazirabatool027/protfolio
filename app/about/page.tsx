import Image from "next/image";
import Link from "next/link";
import {
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Facebook,
} from "lucide-react";
import Testimonials from "@/components/Testimonial";
import PricingSection from "@/components/PricingSection";

export default function AboutPage() {
  return (
    <section className="bg-[#0a0a0a] text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* ================= HEADING ================= */}
        <div className="text-center mb-24">
          <p className="text-gray-400 uppercase tracking-[0.3em] text-sm">
            Get to know me
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            About Me
          </h2>
          <div className="w-20 h-1 bg-emerald-400 mx-auto mt-6" />
        </div>

        {/* ================= INFO ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-28">

          {/* IMAGE */}
          <div className="relative group">
            <div className="relative z-10 p-4 bg-[#111111] inline-block">
              <Image
                src="/images/IMG1.png"
                alt="Nazira Batool – Frontend Developer"
                width={420}
                height={420}
                className="object-cover grayscale group-hover:grayscale-0 transition duration-500"
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className="pt-6">
            <p className="text-emerald-400 font-semibold mb-3">
              Who am I?
            </p>

            <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-snug">
              I'm Nazira Batool, a <br />
              Frontend Developer & UI Specialist
            </h3>

            <p className="text-gray-400 leading-relaxed mb-10 border-b border-gray-800 pb-8">
              I’m a frontend developer based in Pakistan with over{" "}
              <strong className="text-white">1.5+ years of experience</strong>{" "}
              building modern, responsive, and user-friendly web applications.
              I specialize in React, Next.js, and Tailwind CSS, and I enjoy
              turning ideas into clean, high-quality digital experiences.
            </p>

            {/* DETAILS */}
            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-10 mb-12 text-sm">
              <div className="flex gap-2">
                <span className="font-semibold min-w-[70px]">Name:</span>
                <span className="text-gray-400">Nazira Batool</span>
              </div>

              <div className="flex gap-2">
                <span className="font-semibold min-w-[70px]">Email:</span>
                <a
                  href="mailto:nazira@example.com"
                  className="text-emerald-400 hover:underline"
                >
                  nazira@example.com
                </a>
              </div>

              <div className="flex gap-2">
                <span className="font-semibold min-w-[70px]">Experience:</span>
                <span className="text-gray-400">1.5+ Years</span>
              </div>

              <div className="flex gap-2">
                <span className="font-semibold min-w-[70px]">Location:</span>
                <span className="text-gray-400">Skardu, Pakistan</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-8">
               <a
    href="/CV.pdf"
    download
    className="px-8 py-3 bg-emerald-500 text-black font-semibold rounded-full hover:bg-emerald-400 transition"
  >
    Download CV
  </a>
              <div className="flex gap-5 text-gray-400 border-l border-gray-800 pl-8">
                <a href="https://twitter.com" target="_blank">
                  <Twitter className="hover:text-emerald-400 transition" />
                </a>
                <a href="https://www.instagram.com/codewithnazira?igsh=NjkwdTA5bHJjbw==" target="_blank">
                  <Instagram className="hover:text-emerald-400 transition" />
                </a>
                <a href="https://www.linkedin.com/in/nazira-batool-84726b3a2/" target="_blank">
                  <Linkedin className="hover:text-emerald-400 transition" />
                </a>
                <a href="https://github.com/Qaximy" target="_blank">
                  <Github className="hover:text-emerald-400 transition" />
                </a>
                <a href="https://www.facebook.com/share/1CtnvZwZXF/" target="_blank">
                  <Facebook className="hover:text-emerald-400 transition" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SERVICES ================= */}
        <div className="mb-32">
          <div className="mb-16">
            <p className="text-gray-400 uppercase tracking-[0.3em] text-sm">
              Services I offer
            </p>
            <h2 className="text-4xl font-bold mt-3">
              My Services
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Frontend Development",
              "React & Next.js Apps",
              "Responsive Web Design",
              "UI / UX Implementation",
              "Landing Pages",
              "Website Maintenance",
            ].map((service) => (
              <div
                key={service}
                className="
                  bg-[#161616]
                  border-b-2 border-transparent
                  shadow-[0_6px_16px_rgba(0,0,0,0.2)]
                  px-[42px] py-[38px]
                  transition-all duration-150
                  hover:border-emerald-400
                "
              >
                <h4 className="text-lg font-semibold mb-3">
                  {service}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  High-quality service focused on performance, clean UI,
                  and responsive design.
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= TESTIMONIALS ================= */}
        <Testimonials />

        {/* ================= PRICING ================= */}
        <PricingSection />

      </div>
    </section>
  );
}
