import React from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Award } from "lucide-react";

const SOLUTIONS_CONTENT = [
  "Leveraging advanced technologies, we manufacture and trade industrial chemicals that meet international standards of quality and safety.",
  "Our trading division enables the smooth flow of goods and services across multiple sectors. Backed by a robust logistics network and market expertise, we facilitate the movement of building materials, industrial supplies, and consumer goods.",
  "We ensure efficient supply chains, strict quality control, and sustainable practices in every engagement.",
];

const ADVANTAGES_LIST = [
  "Multi-Sector Expertise – From construction to chemicals, we serve multiple industries.",
  "Global Backing – Supported by Tourmaline Mining & Export Pvt. Ltd’s international network.",
  "Commitment to Vision 2030 – Contributing to KSA’s economic diversification.",
  "Quality & Reliability – Every project, product, and service meets the highest standards.",
  "Client-Centric Approach – Tailored solutions that ensure long-term partnerships.",
];

export default function Solutions() {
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
            Solutions & Insights
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-12 flex flex-col lg:flex-row items-start gap-12">
        <div className="lg:w-1/2 w-full">
          {/* Optional Hero Image */}
          <div className="relative rounded-xl overflow-hidden shadow-xl group mb-6">
            <img
              src="/images/solutions-hero.jpeg"
              alt="Solutions & Insights"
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
          <h1 className="text-4xl font-bold text-black mb-6">
            Solutions & Insights
          </h1>
          <div className="space-y-6">
            {SOLUTIONS_CONTENT.map((text, idx) => (
              <p key={idx} className="text-gray-700 text-lg leading-relaxed">
                {text}
              </p>
            ))}

            {/* Advantages */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Why Choose LUXE STONE?</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          {ADVANTAGES_LIST.map((adv, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <Award className="w-5 h-5 text-black mt-1 flex-shrink-0" />
              <span>{adv}</span>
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
