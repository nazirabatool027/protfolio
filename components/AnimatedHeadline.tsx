"use client";

import React, { useState, useEffect } from "react";

const AnimatedHeadline = () => {
  const words = [" Frontend Developer", "Designer", "Freelancer"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center gap-3 text-2xl md:text-4xl font-light text-gray-300">
      <span>I'm a</span>
      <span className="text-white relative flex items-center">
        {words[currentWordIndex]}
        <span className="ml-2 inline-block w-1 h-10 bg-emerald-500 animate-pulse"></span>
      </span>
    </div>
  );
};

export default AnimatedHeadline;
