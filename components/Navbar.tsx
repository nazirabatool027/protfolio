import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-6 bg-transparent">
      
      {/* Logo Section with Home Link */}
      <Link href="/" className="flex items-center gap-2">
        <div className="w-6 h-6 bg-emerald-500 rounded-sm rotate-45"></div>
        <span className="text-2xl font-bold text-gray-300 tracking-tighter">
          Protfolio
        </span>
      </Link>

      {/* Navigation Links */}
      <div className="hidden md:flex gap-8 items-center">
        {['About', 'Resume', 'Work', 'Skills', 'Contact'].map((item) => (
          <Link 
            key={item} 
            href={`/${item.toLowerCase()}`}
            className="text-xl font-medium text-gray-300 hover:text-emerald-400 transition-colors duration-300"
          >
            {item}
          </Link>
        ))}
      </div>

      {/* Mobile Menu Icon */}
      <div className="md:hidden text-white">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </div>
    </nav>
  );
};

export default Navbar;
