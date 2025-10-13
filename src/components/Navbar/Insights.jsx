import React from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Clock } from "lucide-react";

const INSIGHTS_CONTENT = [
  "At LUXE STONE, we believe in sharing knowledge and trends that shape the natural stone and construction industries.",
  "Our Insights section covers market trends, innovations, case studies, and expert analyses to help clients, partners, and industry professionals make informed decisions.",
  "We are committed to providing valuable content that reflects our expertise, experience, and commitment to quality across KSA, GCC, and beyond.",
];

const INSIGHTS_TOPICS = [
  "Market Trends & Analysis",
  "Innovative Stone Solutions",
  "Sustainable Construction Practices",
  "Case Studies & Project Highlights",
  "Industry News & Updates",
];

export default function Insights() {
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
            Insights
          </li>
        </ol>
      </nav>

      {/* Header Section */}
      <header className="mb-12 flex flex-col lg:flex-row items-start gap-12">
        <div className="lg:w-1/2 w-full">
          {/* Hero Image */}
          <div className="relative rounded-xl overflow-hidden shadow-xl group mb-6">
            <img
              src="/images/insights-hero.jpeg"
              alt="Insights"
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
          <h1 className="text-4xl font-bold text-black mb-6">Insights</h1>
          <div className="space-y-6">
            {INSIGHTS_CONTENT.map((text, idx) => (
              <p key={idx} className="text-gray-700 text-lg leading-relaxed">
                {text}
              </p>
            ))}

            {/* Focus Areas */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Our Focus Areas</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          {INSIGHTS_TOPICS.map((topic, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <Clock className="w-5 h-5 text-black mt-1 flex-shrink-0" />
              <span>{topic}</span>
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
