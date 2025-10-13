// About.jsx
import React from "react";
import { Check, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";

// Animation for individual elements fading up
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

// Animation container for staggering children (the words in the heading)
const sentenceContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08, // Time between each word animating in
      delayChildren: 0.2,
    },
  },
};

// Animation for each word in the heading
const wordAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
    },
  },
};

// Features data
const features = [
  "Comprehensive Services",
  "Advanced Technology",
  "Transparent Communication",
];

const About = () => {
  const headingText = "Shaping Landmarks Delivering Value";

  return (
    <section id="about" className="py-16 px-8 lg:py-24 bg-gray-50 font-poppins">
      <div className="max-w-7xl mx-auto md:grid md:grid-cols-2 md:gap-16 items-center">
        {/* Left Column - Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="w-full h-full"
        >
          <div className="w-full h-full md:h-[65vh] md:mt-20 overflow-hidden rounded-tl-[60px] rounded-br-[60px] rounded-tr-xl rounded-bl-xl">
            <img
              src="/images/about.webp"
              alt="About Us"
              className="w-full h-full object-cover"
            />
            
          </div>
        </motion.div>

        {/* Right Column - Content */}
        <div className="mt-10 md:mt-0 flex flex-col">
          {/* Header */}
          <motion.span
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
            className="text-yellow-500 font-semibold uppercase tracking-wider text-sm"
          >
            ABOUT US
          </motion.span>
          
          {/* Animated Heading */}
          <motion.h2
            variants={sentenceContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="text-xl font-poppins lg:text-5xl md:text-4xl font-bold text-gray-700 mt-2 leading-tight"
          >
            {headingText.split(" ").map((word, index) => (
              <motion.span
                key={index}
                variants={wordAnimation}
                className="inline-block "
              >
                {word}&nbsp; {/* Add space back */}
              </motion.span>
            ))}
          </motion.h2>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            variants={fadeInUp}
            className="text-gray-600 mt-4 text-base"
          >
            Luxe Stones Company has rapidly grown into a trusted and dynamic name in the Kingdom of Saudi Arabia, offering comprehensive solutions across Luxury Stones, Industrial Chemicals, and Construction. Guided by a strong commitment to quality, innovation, and reliability, we deliver products and services that meet international standards while catering to the diverse needs of our clients.
We stand at the crossroads of sophistication and strength — delivering premium luxury stones, trusted industrial chemical solutions, and world-class construction services across the Kingdom.
          </motion.p>

          {/* Features List */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            variants={fadeInUp}
            className="bg-blue-50 p-6 rounded-lg mt-8"
          >
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <div className="bg-yellow-400 text-white rounded-full p-2 text-xs flex-shrink-0 flex items-center justify-center">
                    <Check size={12} />
                  </div>
                  <span className="ml-4 font-medium text-gray-700">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            variants={fadeInUp}
            className="mt-8 flex flex-col sm:flex-row sm:items-center sm:gap-6 gap-4"
          >
            {/* Button */}
            

            {/* Contact Info */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="bg-yellow-500 rounded-full p-3 flex items-center justify-center text-white">
                  <PhoneCall size={20} />
                </div>
              </div>
              <div>
                <p className="text-gray-500 text-sm">
                  Contact Us
                  Head Office – Saudi Arabia
                </p>
                <p className="font-bold text-gray-700 text-lg">
                  +966 537136925 <br/>+96654 5353076
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;