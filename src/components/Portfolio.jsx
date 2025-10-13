"use client";
import React from "react";

export default function Portfolio() {
  const projects = [
    {
      img: "/images/work1.jpeg",
      title: "Luxury Hospitality",
      desc: "Premium marble installations for luxury hotels",
    },
    {
      img: "/images/work2.jpeg",
      title: "Commercial Complexes",
      desc: "Granite solutions for corporate buildings",
    },
    {
      img: "/images/work3.jpg",
      title: "Architectural Features",
      desc: "Custom stonework for prestigious projects",
    },
  ];

  return (
    <section id="portfolio" className="py-20 font-poppins">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-poppins lg:text-5xl font-bold text-gray-700 mt-2 leading-tight">
            Our Work
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 font-light leading-relaxed">
            Premium natural stone solutions for prestigious projects
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 ">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="relative group overflow-hidden rounded-3xl shadow-lg  cursor-pointer"
            >
              {/* Image */}
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-[50vh] object-cover transition-transform duration-500 group-hover:scale-105 group-hover:blur-sm"
              />

              {/* Animated Text at Bottom */}
              <div className="absolute bottom-0 left-0 w-full  bg-opacity-40 p-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <h3 className="text-xl font-semibold text-white mb-1 transform translate-y-6 group-hover:translate-y-0 transition-all duration-500">
                  {project.title}
                </h3>
                <p className="text-white text-sm leading-relaxed transform translate-y-6 group-hover:translate-y-0 transition-all duration-500 delay-150">
                  {project.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
