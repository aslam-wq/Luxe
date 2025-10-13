import React, { useState } from 'react';

const faqs = [
  {
    question: 'About LUXE STONE',
    answer:
      'LUXE STONE Company, a proud subsidiary of Tourmaline Mining & Export Pvt. Ltd, India, brings world-class expertise in import, export, and processing of marble, granite, and premium stones to the Kingdom of Saudi Arabia. With a commitment to quality, innovation, and reliability, we deliver natural stone solutions for iconic projects across KSA, GCC, and beyond.',
  },
  {
    question: 'Our Core Values',
    answer:
      'Reliability in every engagement. Quality-driven solutions. Client-focused partnerships. Commitment to Vision 2030 goals.',
  },
  {
    question: 'Our Services',
    answer:
      '1. Marble & Granite (Import, Export & Processing) — We specialize in sourcing, processing, and supplying premium marble and granite. 2. General Contracting — We deliver end-to-end contracting solutions with a focus on quality, safety, and timely execution. 3. Industrial Chemicals — We manufacture and trade industrial chemicals meeting international standards. 4. General Trading — We enable smooth flow of goods and services across multiple sectors.',
  },
  {
    question: 'Why Choose LUXE STONE?',
    answer:
      '✅ Multi-Sector Expertise – From construction to chemicals. ✅ Global Backing – Supported by Tourmaline Mining & Export Pvt. Ltd. ✅ Commitment to Vision 2030 – Contributing to KSA’s economic diversification. ✅ Quality & Reliability – Every project, product, and service meets the highest standards. ✅ Client-Centric Approach – Tailored solutions ensuring long-term partnerships.',
  },
  {
    question: 'Target Audience',
    answer:
      'LUXE STONE COMPANY serves government entities, developers, construction companies, architects, designers, and corporate clients across Saudi Arabia and the GCC region. We cater to businesses seeking premium natural stones, industrial materials, contracting services, and reliable trading partnerships.',
  },
  {
    question: 'Contact Us',
    answer:
      '📍 Head Office – Saudi Arabia | 📞 +966 537136925 / +96654 5353076 | 📧 luxestone@luxstoneco.com | 🌐 www.luxstoneco.com',
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-md p-8 md:p-12">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Left Section */}
          <div>
            <span className="text-sm text-yellow-400 font-semibold uppercase tracking-wide">
              Frequently Asked Questions
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4 text-gray-900">
              Frequently asked <span className="text-yellow-400">questions</span>
            </h1>
            <p className="text-gray-500 mt-4 text-sm md:text-base leading-relaxed">
              LUXE STONE COMPANY — Jeddah, Kingdom of Saudi Arabia. Choose a service that fits your business needs and budget. No hidden fees, no surprises — just premium quality, reliability, and craftsmanship.
            </p>
          </div>

          {/* Right Section */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`border border-gray-200 rounded-2xl transition-all duration-300 ${
                  openIndex === index ? 'bg-purple-50' : 'bg-white'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center p-4 text-left focus:outline-none"
                >
                  <span className="text-gray-800 font-medium text-base md:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={`transition-transform duration-300 text-yellow-400 ${
                      openIndex === index ? 'rotate-180' : 'rotate-0'
                    }`}
                  >
                    ▼
                  </span>
                </button>
                {openIndex === index && (
                  <div className="px-4 pb-4 text-sm md:text-base text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
