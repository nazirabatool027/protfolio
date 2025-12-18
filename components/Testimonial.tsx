"use client";
import React from 'react';
import Image from 'next/image';
import { Quote } from 'lucide-react'; // icons ke liye
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "Julia Sakura",
      role: "Envato Customer",
      image: "/images/pics.jpg", // apni image dalein
      text: "Emma did an excellent creative job, addressing our request quickly, and also providing her own graphic insight, being open to feedback and changes or edits when they arose. She worked with us the entire way. Highly recommended."
    },
    {
      id: 2,
      name: "John Santana",
      role: "Entrepreneur",
      image: "/images/pics.jpg",
      text: "Emma did an excellent creative job, addressing our request quickly, and also providing her own graphic insight, being open to feedback and changes or edits when they arose. She worked with us the entire way. Highly recommended."
    },
    {
      id: 3,
      name: "Maria Wilson",
      role: "Product Manager",
      image: "/images/pics.jpg",
      text: "Outstanding experience! The attention to detail and the modern aesthetic brought our project to life. Communication was seamless and delivery was ahead of schedule."
    }
  ];

  return (
    <section className="bg-[#0b0b0b] text-white py-12 px-6 md:px-20">
      <div className=" ">
        
        {/* Header Section */}
        <div className="mb-12">
          <p className="text-gray-500 text-xl mb-2">What my clients think about me</p>
          <h2 className="text-4xl font-bold">Testimonials</h2>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 5000 }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1 },
            1024: { slidesPerView: 2 }, // Image ki tarah 2 cards dikhane ke liye
          }}
          className="testimonial-swiper pb-16"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              <div className="bg-[#111111] p-14 relative h-full border border-transparent hover:border-gray-800 transition-all duration-300">
                
                {/* Top Row: User Info & Quote Icon */}
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-gray-800">
                      <Image 
                        src={review.image} 
                        alt={review.name} 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold leading-none mb-1">{review.name}</h4>
                      <span className="text-gray-500 text-sm">{review.role}</span>
                    </div>
                  </div>
                  {/* Quote Icon (Green color like your design) */}
                  <Quote size={40} className="text-emerald-500 opacity-80" fill="currentColor" />
                </div>

                {/* Review Text */}
                <p className="text-gray-400 leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Custom CSS for Pagination Dots to match Emerald theme */}
      <style jsx global>{`
        .testimonial-swiper .swiper-pagination-bullet {
          background: #4b5563;
          opacity: 1;
        }
        .testimonial-swiper .swiper-pagination-bullet-active {
          background: #10b981 !important; /* Emerald-500 */
          width: 20px;
          border-radius: 4px;
        }
        .testimonial-swiper {
          padding-bottom: 60px !important;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;