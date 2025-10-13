import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";


const heroImages = [
  "/images/hero1.jpg",
  "/images/hero2.jpg",
  "/images/hero3.jpg",
];


const handleNavigate = (item) => {
  if (item.id) {
    const element = document.getElementById(item.id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }
};

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto change background every 3s
  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroImages.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isPaused]);

  return (
    <div className="md:bg-white md:rounded-3xl md:mx-6 md:my-6 md:shadow-lg bg-transparent">
      <section
  id="hero"
  onMouseEnter={() => setIsPaused(true)}
  onMouseLeave={() => setIsPaused(false)}
  className="
    relative w-full h-[92vh] md:h-[135vh] flex flex-col items-center justify-center
    overflow-hidden font-poppins text-white
    rounded-none md:rounded-3xl
  "
  style={{
    backgroundImage: `url(${heroImages[currentSlide]})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    transition: "background-image 1.2s ease-in-out",
  }}
>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#001f3f]/70 via-[#002b5c]/60 to-[#001f3f]/80 z-0 rounded-none md:rounded-3xl"></div>

        {/* Navbar */}
        <div className="absolute top-0 left-0 w-full z-20">
          <Navbar />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 md:px-12 max-w-4xl">
          <p className="text-yellow-400 font-semibold tracking-widest text-sm md:text-base uppercase mb-4 animate-slideDown">
            Welcome to Luxe Stone
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4 animate-slideUp tracking-tight">
            Welcome to Luxe Stone
            <span className="block text-yellow-400 animate-fadeIn delay-300">
              Company
            </span>
          </h1>

          <p className="text-white/90 text-sm sm:text-base md:text-lg mb-10 max-w-2xl mx-auto animate-fadeInUp delay-500">
            Luxe Stones Company has rapidly grown into a trusted and dynamic name
            in the Kingdom of Saudi Arabia
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4 animate-fadeInUp delay-700">
            <a
              onClick={() => handleNavigate({ id: "values" })}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold cursor-pointer
                        px-6 py-3 sm:px-8 sm:py-3 text-sm sm:text-base 
                        rounded-lg shadow-lg transition-all flex items-center justify-center gap-2 group hover:scale-105"
            >
              Get Started
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </a>

            <a
              onClick={() => handleNavigate({ id: "services" })}
              className="border-2 cursor-pointer border-white/80 text-white hover:bg-white hover:text-[#001f3f] 
                        font-semibold px-6 py-3 sm:px-8 sm:py-3 text-sm sm:text-base 
                        rounded-lg transition-all flex items-center justify-center gap-2 group hover:scale-105"
            > 
                View Projects
            
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Animation Styles */}
        <style jsx>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(60px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-fadeInUp {
            animation: fadeInUp 1.2s ease forwards;
          }

          .animate-fadeIn {
            animation: fadeIn 1.5s ease forwards;
          }

          .animate-slideUp {
            animation: slideUp 1.2s ease forwards;
          }

          .animate-slideDown {
            animation: slideDown 1.2s ease forwards;
          }

          .delay-300 {
            animation-delay: 0.3s;
          }
          .delay-500 {
            animation-delay: 0.5s;
          }
          .delay-700 {
            animation-delay: 0.7s;
          }
        `}</style>
      </section>
    </div>
  );
};

export default Hero;
