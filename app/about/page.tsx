import Image from "next/image";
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
    <section className="bg-[#0a0a0a] text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* ================= HEADING ================= */}
        <div className="text-center mb-20">
          <p className="text-gray-400 uppercase tracking-widest">
            Get to know me
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            About Me
          </h2>
          <div className="w-20 h-1 bg-emerald-400 mx-auto mt-6" />
        </div>

        {/* ================= INFO SECTION ================= */}
        <div className="grid lg:grid-cols-2 gap-4 items-start mb-24">

          {/* LEFT IMAGE */}
          <div className="relative group">
            <div className="relative z-10 p-4 bg-[#111111] inline-block">
              <Image
                src="/images/pics.jpg"
                alt="Nazira Batool"
                width={400}
                height={400}
                className="object-cover grayscale group-hover:grayscale-0 transition duration-500"
              />
            </div>
      
          </div>

          {/* RIGHT CONTENT */}
          <div className="pt-8 ">
            <h6 className="text-emerald-400 font-bold mb-4 text-lg">
              Who am I?
            </h6>

            <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-tight space-y-2">
              I'm Nazira Batool, a Frontend Developer <br /> & UI/UX Designer
            </h3>

            <p className="text-gray-400 leading-relaxed mb-10 border-b border-gray-800 pb-8">
              I am a frontend developer based in Pakistan. I build modern,
              responsive and user-friendly web applications using React,
              Next.js and Tailwind CSS. I help convert ideas into meaningful
              digital products with clean UI and smooth UX.
            </p>

            {/* INFO GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-10">
              <div className="flex gap-2">
                <span className="font-bold min-w-[60px]">Name:</span>
                <span className="text-gray-400">Nazira Batool</span>
              </div>

              <div className="flex gap-2">
                <span className="font-bold min-w-[60px]">Email:</span>
                <a
                  href="mailto:nazira@example.com"
                  className="text-emerald-400 hover:underline"
                >
                  nazira@example.com
                </a>
              </div>

              <div className="flex gap-2">
                <span className="font-bold min-w-[60px]">Age:</span>
                <span className="text-gray-400">22</span>
              </div>

              <div className="flex gap-2">
                <span className="font-bold min-w-[60px]">From:</span>
                <span className="text-gray-400">Skardu, Pakistan</span>
              </div>
            </div>

            {/* BUTTON & SOCIALS */}
            <div className="flex flex-wrap items-center gap-8">
              <button className="px-8 py-3 bg-emerald-500 text-black font-bold rounded-full hover:bg-emerald-400 transition">
                Download CV
              </button>

              <div className="flex gap-5 text-gray-400 border-l border-gray-800 pl-8">
                <Twitter className="hover:text-white cursor-pointer" />
                <Instagram className="hover:text-white cursor-pointer" />
                <Linkedin className="hover:text-white cursor-pointer" />
                <Github className="hover:text-white cursor-pointer" />
                <Facebook className="hover:text-white cursor-pointer" />
              </div>
            </div>
          </div>
        </div>

        {/* ================= SERVICES ================= */}
      <div className="mb-32">
  <div className="mb-16">
    <p className="text-gray-400 uppercase tracking-widest">
      Services I offer
    </p>
    <h2 className="text-4xl font-extrabold mt-2">
      My Services
    </h2>
  </div>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {[
      "Design Trends",
      "Figma / PSD Design",
      "Web Development",
      "Fully Responsive",
      "Branding",
      "Customer Support",
    ].map((service) => (
      <div
        key={service}
        className="
          bg-[#161616]
          border-b-2 border-transparent
          shadow-[0_6px_16px_rgba(0,0,0,0.2)]
          px-[42px] py-[38px]
          transition-all duration-150 ease-in-out
          hover:border-emerald-400
        "
      >
        <h4 className="text-lg font-semibold mb-3">
          {service}
        </h4>
        <p className="text-gray-400 text-sm leading-relaxed">
          High-quality service focused on modern UI and performance.
        </p>
      </div>
    ))}
  </div>
</div>


        {/* ================= TESTIMONIALS ================= */}
       <Testimonials/>

        {/* ================= PRICING ================= */}
    <PricingSection/>

      </div>
    </section>
  );
}
