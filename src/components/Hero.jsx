import React, { useState, useEffect } from "react";

const heroImages = [
  "/images/hero1.jpg",
  "/images/hero2.jpg",
  "/images/hero3.jpg",
];

const heroLinks = [
  {
    href: "#marble-granite",
    title: "Marble & Granite",
    desc: "We specialize in sourcing, processing, and supplying premium marble and granite for architectural, interior, and large-scale construction projects across KSA & GCC.",
  },
  {
    href: "#general-contracting",
    title: "General Contracting",
    desc: "End-to-end construction solutions including project management, operations & maintenance, piping works, and design-build services tailored to client needs.",
  },
  {
    href: "#industrial-chemicals",
    title: "Industrial Chemicals",
    desc: "Manufacturing and trading of high-quality industrial chemicals for construction, oil & gas, water treatment, and various other industries with global standards.",
  },
  {
    href: "#general-trading",
    title: "General Trading",
    desc: "Reliable sourcing and trading of building materials, industrial supplies, consumer goods, and specialized products to meet diverse business requirements.",
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroImages.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused]);

  return (
    <div
      className="relative w-full min-h-screen md:min-h-[750px] font-poppins overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slider images */}
      {heroImages.map((img, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={img}
            alt={`Slide ${idx + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10"></div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-[1392px] w-full mx-auto px-4 md:px-14 pt-32 md:pt-44 pb-12">
        <h1 className="text-white text-[32px] md:text-[58px] leading-tight font-light mb-4">
          Welcome to{" "}
          <strong className="font-semibold">Luxe Stone Company</strong>
        </h1>
        <p className="text-white text-md md:text-lg max-w-2xl leading-relaxed font-light">
          Luxe Stones Company has rapidly grown into a trusted and dynamic name
          in KSA, offering comprehensive solutions across Luxury Stones,
          Contracting, and Trading sectors.
        </p>
      </div>

      {/* Hero Links Section (always visible) */}
      <div className="relative z-20 max-w-[1392px] w-full mx-auto px-4 md:px-14 pb-16">
        <div className="bg-white/90 backdrop-blur-md grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6 rounded-2xl shadow-lg">
          {heroLinks.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-start items-start text-left h-full"
            >
              <h2 className="text-[22px] md:text-[24px] font-semibold">
                <a
                  href={item.href}
                  className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-blue-900 hover:underline"
                >
                  {item.title}
                </a>
              </h2>
              <p className="text-slate-700 text-[15px] leading-snug flex-grow">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {heroImages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all ${
              idx === currentSlide ? "bg-blue-600" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
