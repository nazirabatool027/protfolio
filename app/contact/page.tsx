"use client";

import React from "react";
import { User, MapPin, Phone, Mail } from "lucide-react";

interface ContactInfoProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const ContactPage = () => {
  return (
    <section className="bg-[#0b0b0b] text-white py-24 px-6 md:px-20 min-h-screen">
      <div className="max-w-6xl mx-auto">

        {/* --- HEADER --- */}
        <div className="text-center mb-20">
          <p className="text-gray-500 text-sm uppercase tracking-[0.3em] mb-3">
            Always available for work inquiries
          </p>
          <h2 className="text-5xl font-extrabold mb-5">Get in Touch</h2>
          <div className="flex justify-center items-center gap-1">
            <div className="h-[3px] w-12 bg-emerald-500"></div>
            <div className="h-[3px] w-2 bg-emerald-500"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* --- LEFT SIDE: MESSAGE FORM --- */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Send Me a Message</h3>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-[#111111] border border-transparent focus:border-emerald-500 p-4 outline-none transition rounded-sm"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-[#111111] border border-transparent focus:border-emerald-500 p-4 outline-none transition rounded-sm"
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full bg-[#111111] border border-transparent focus:border-emerald-500 p-4 outline-none transition rounded-sm"
              />
              <textarea
                placeholder="Your Message"
                rows={6}
                className="w-full bg-[#111111] border border-transparent focus:border-emerald-500 p-4 outline-none transition rounded-sm resize-none"
              ></textarea>

              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-3 px-8 rounded-full transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* --- RIGHT SIDE: CONTACT INFO --- */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Contact Info</h3>
            <p className="text-gray-400 mb-10 leading-relaxed">
              I'm always open for freelance work or new projects. Feel free to reach out for collaboration or inquiries.
            </p>

            <div className="space-y-8 relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-2 bottom-2 w-px bg-gray-800"></div>

              <ContactInfoItem
                icon={<User className="text-emerald-500" size={24} />}
                label="Name"
                value="Nazira Batool"
              />
              <ContactInfoItem
                icon={<MapPin className="text-emerald-500" size={24} />}
                label="Location"
                value="Skardu, Pakistan"
              />
              <ContactInfoItem
                icon={<Phone className="text-emerald-500" size={24} />}
                label="Call Me"
                value="+92 300 1234567"
              />
              <ContactInfoItem
                icon={<Mail className="text-emerald-500" size={24} />}
                label="Email Me"
                value="nazirabatool@example.com"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// Reusable Contact Info Item Component
const ContactInfoItem = ({ icon, label, value }: ContactInfoProps) => (
  <div className="flex items-start gap-6 relative z-10">
    <div className="bg-[#0b0b0b] p-2">{icon}</div>
    <div className="border-l border-gray-800 pl-6">
      <h4 className="text-lg font-bold leading-tight">{label}</h4>
      <p className="text-gray-400 text-sm mt-1">{value}</p>
    </div>
  </div>
);

export default ContactPage;
