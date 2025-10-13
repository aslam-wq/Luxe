"use client";
import React, { useEffect } from "react";
import {
  LazyMotion,
  m,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { CheckCircle, Lightbulb, Hammer, Award } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/Card";

// ✅ LazyMotion loader (loads animation features only when needed)
const loadFeatures = () =>
  import("framer-motion").then((res) => res.domAnimation);

// ✅ Animated Counter Component (0 → target number)
function Counter({ from = 0, to = 500, duration = 2 }) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.floor(latest));

  useEffect(() => {
    const controls = animate(count, to, { duration });
    return controls.stop;
  }, [count, to, duration]);

  return <m.span>{rounded}</m.span>;
}

// ✅ Data for values
const values = [
  {
    id: 1,
    icon: <Lightbulb className="h-8 w-8 text-yellow-400 mb-3" />,
    title: "Innovation Solutions",
    description:
      "We leverage cutting-edge technologies and global expertise to provide innovative stone solutions, industrial chemicals, and general trading services. From custom finishes to advanced manufacturing processes",
    image: "/images/value1.jpg",
  },
  {
    id: 2,
    icon: <Hammer className="h-8 w-8 text-yellow-400 mb-3" />,
    title: "Quality Craftsmanship",
    description:
      "Our products and services undergo strict quality control, ensuring superior stone finishing, durable industrial chemicals,",
    image: "/images/value2.jpg",
  },
  {
    id: 3,
    icon: <Award className="h-8 w-8 text-yellow-400 mb-3" />,
    title: "Expertise And Experience",
    description:
      "Backed by the global network of Tourmaline Mining & Export Pvt. Ltd, we have experience serving prestigious projects such as ISRO and landmark real estate, commercial, and hospitality developments.",
    image: "/images/value3.jpg",
  },
  {
    id: 4,
    icon: <Hammer className="h-8 w-8 text-yellow-400 mb-3" />,
    title: "Commitment To Excellence",
    description:
      "We deliver excellence in every engagement—whether it’s marble & granite supply, general contracting, industrial chemicals, or trading. and alignment with Saudi Arabia’s Vision 2030 goals.",
    image: "/images/value4.jpeg",
  },
];

export default function Values() {
  // ✅ Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <LazyMotion features={loadFeatures}>
      <section className="py-20 bg-white font-poppins" id="values">
        <div className="container mx-auto px-6">
          {/* ===== Header ===== */}
          <m.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm text-yellow-500 uppercase font-medium tracking-wider">
              Why Choose Us?
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold text-gray-900 mb-4">
              Why we're your best choice
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
              Developed in close collaboration with our partners and clients,
              combines industry knowledge, decades of experience, integrity, and
              adaptability to deliver excellence to our clients.
            </p>
          </m.div>

          {/* ===== Values Grid ===== */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, i) => (
              <m.div
                key={value.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                custom={i}
                viewport={{ once: true, amount: 0.2 }}
                className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-500"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 h-full">
                  {/* Text Section */}
                  <div className="p-6 flex flex-col justify-center">
                    {value.icon}
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {value.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6">
                      {value.description}
                    </p>
                    <p className="text-3xl font-bold text-gray-800 flex items-baseline">
                      {value.id === 1 && (
                        <>
                          <p className="text-3xl font-bold text-gray-800 flex items-baseline">
                            <Counter from={0} to={500} duration={3.5} />+
                          </p>
                          
                        </>
                      )}
                    </p>
                    
                  </div>

                  {/* Image Section */}
                  <div className="relative h-52 sm:h-auto overflow-hidden">
                    <m.img
                      src={value.image}
                      alt={value.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>
              </m.div>
            ))}
          </div>

          {/* ===== Bottom Features ===== */}
          <div className="mt-20 text-center">
            <h3 className="text-xl sm:text-2xl md:text-3xl mb-8 font-medium text-gray-900">
              Why Choose LUXE STONE?
            </h3>
            <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl text-left">
              {[
                "Multi-Sector Expertise – From construction to chemicals",
                "Global Backing – International network support",
                "Commitment to Vision 2030 – Economic diversification",
                "Quality & Reliability – Highest standards in all projects",
              ].map((text, i) => (
                <m.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="flex items-start"
                >
                  <CheckCircle className="flex-shrink-0 mr-3 h-6 w-6 text-yellow-500 mt-1" />
                  <span className="text-gray-700 text-sm sm:text-base">
                    {text}
                  </span>
                </m.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
