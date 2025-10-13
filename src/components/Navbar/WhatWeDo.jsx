import React from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Award } from "lucide-react";

const WHAT_WE_DO_CONTENT = [
  "LUXE STONE Company, a proud subsidiary of Tourmaline Mining & Export Pvt. Ltd, India, brings world-class expertise in import, export, and processing of marble, granite, and premium stones to the Kingdom of Saudi Arabia.",
  "With a commitment to quality, innovation, and reliability, we deliver natural stone solutions for iconic projects across KSA, GCC, and beyond.",
  "Tourmaline Mining & Export Pvt. Ltd has built a distinguished portfolio, serving as a trusted partner in prestigious ventures such as ISRO, landmark real estate, commercial, mixed-use, and hospitality developments.",
  "LUXE STONE has rapidly established itself as a dynamic and trusted name in KSA. Known for its reliability, quality, and diverse service portfolio, the company operates in several key sectors, delivering excellence and value in every engagement.",
];

const CORE_VALUES = [
  "Reliability in every engagement",
  "Quality-driven solutions",
  "Client-focused partnerships",
  "Commitment to Vision 2030 goals",
];

export default function WhatWeDo() {
  return (
    <main className="container mx-auto px-4 py-20 bg-white text-black">
      {/* Breadcrumb */}
      <nav className="mb-8" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-sm text-gray-500">
          <li>
            <Link to="/" className="hover:text-black transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-black" aria-current="page">
            What We Do
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-12 flex flex-col lg:flex-row items-start gap-12">
        <div className="lg:w-1/2 w-full">
          {/* Optional Hero Image */}
          <div className="relative rounded-xl overflow-hidden shadow-xl group mb-6">
            <img
              src="/images/whatwedo-2.jpg"
              alt="What We Do"
              className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-medium">
                LUXE STONE
              </span>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 w-full">
          <h1 className="text-4xl font-bold text-black mb-6">What We Do</h1>
          <div className="space-y-6">
            {WHAT_WE_DO_CONTENT.map((text, idx) => (
              <p key={idx} className="text-gray-700 text-lg leading-relaxed">
                {text}
              </p>
            ))}
            {/* Core Values */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Our Core Values</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          {CORE_VALUES.map((value, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <Award className="w-5 h-5 text-black mt-1 flex-shrink-0" />
              <span>{value}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Back Button */}
      <div className="mt-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors duration-200"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
          </div>
        </div>
      </header>

      
    </main>
  );
}
