import React from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Truck } from "lucide-react";

const MARKETS_CONTENT = [
  "From premium natural stones to industrial solutions and large-scale contracting, we serve as a trusted partner to government entities, developers, and businesses across Saudi Arabia and the wider GCC region.",
  "Our Services cover multiple sectors:",
];

const SERVICES_LIST = [
  "Marble & Granite (Import, Export & Processing)",
  "General Contracting (Construction, Operations & Maintenance)",
  "Industrial Chemicals (Manufacturing & Trading)",
  "General Trading",
];

export default function Markets() {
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
            Markets
          </li>
        </ol>
      </nav>

      {/* Header Section */}
      <header className="mb-12 flex flex-col lg:flex-row items-start gap-12">
        <div className="lg:w-1/2 w-full">
          {/* Hero Image */}
          <div className="relative rounded-xl overflow-hidden shadow-xl group mb-6">
            <img
              src="/images/markets-hero.jpg"
              alt="Markets"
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
          <h1 className="text-4xl font-bold text-black mb-6">Markets</h1>
          <div className="space-y-6">
            {MARKETS_CONTENT.map((text, idx) => (
              <p key={idx} className="text-gray-700 text-lg leading-relaxed">
                {text}
              </p>
            
            ))}
            {/* Sectors We Serve */}
            <h2 className="text-2xl mt-20 font-semibold mb-4">Sectors We Serve</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          {SERVICES_LIST.map((service, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <Truck className="w-5 h-5 text-black mt-1 flex-shrink-0" />
              <span>{service}</span>
            </li>
          ))}
        </ul>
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
