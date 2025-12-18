import React from 'react';
import { User, MapPin, Phone, Send } from 'lucide-react';

interface ContactInfoProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const ContactPage = () => {
  return (
    <section className="bg-[#0b0b0b] text-white py-20 px-6 md:px-20 min-h-screen">
      <div className="max-w-6xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-20">
          <p className="text-gray-500 text-sm uppercase tracking-widest mb-2">
            Feel free to contact me anytimes
          </p>
          <h2 className="text-5xl font-extrabold mb-4">Get in Touch</h2>
          <div className="flex justify-center items-center gap-1">
            <div className="h-0.75 w-12 bg-emerald-500"></div>
            <div className="h-0.75 w-2 bg-emerald-500"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* --- LEFT SIDE: MESSAGE FORM --- */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Message Me</h3>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Name" 
                  className="w-full bg-[#111111] border border-transparent focus:border-emerald-500 p-4 outline-none transition rounded-sm"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full bg-[#111111] border border-transparent focus:border-emerald-500 p-4 outline-none transition rounded-sm"
                />
              </div>
              <input 
                type="text" 
                placeholder="Subject" 
                className="w-full bg-[#111111] border border-transparent focus:border-emerald-500 p-4 outline-none transition rounded-sm"
              />
              <textarea 
                placeholder="Message" 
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
            <h3 className="text-2xl font-bold mb-4">Contact Info</h3>
            <p className="text-gray-400 mb-10 leading-relaxed">
              Always available for freelance work if the right project comes along, 
              Feel free to contact me!
            </p>

            <div className="space-y-8 relative">
              {/* Vertical line decoration like in image */}
              <div className="absolute left-6 top-2 bottom-2 w-px bg-gray-800"></div>

              <ContactInfoItem 
                icon={<User className="text-emerald-500" size={24} />}
                label="Name"
                value="Emma Smith"
              />
              <ContactInfoItem 
                icon={<MapPin className="text-emerald-500" size={24} />}
                label="Location"
                value="4155 Mann Island, Liverpool, United Kingdom."
              />
              <ContactInfoItem 
                icon={<Phone className="text-emerald-500" size={24} />}
                label="Call Me"
                value="+44 1632 967704"
              />
              <ContactInfoItem 
                icon={<Send className="text-emerald-500" size={24} />}
                label="Email Me"
                value="emma@example.com"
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
    <div className="bg-[#0b0b0b] p-2">
      {icon}
    </div>
    <div className="border-l border-gray-800 pl-6">
      <h4 className="text-lg font-bold leading-tight">{label}</h4>
      <p className="text-gray-400 text-sm mt-1">{value}</p>
    </div>
  </div>
);

export default ContactPage;