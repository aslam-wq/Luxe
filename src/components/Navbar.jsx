import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { path } from "framer-motion/client";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: "About Us", id: "about" },
    { label: "What We Do", path: "/what-we-do" },
     { label: "Markets", path: "/markets" },
    { label: "Solutions", path: "/solutions" },
    { label: "Insights", path: "/insights" },
  ];

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const handleNavigate = (item) => {
    if (item.id) {
      if (location.pathname === "/") {
        handleScrollTo(item.id);
      } else {
        navigate("/", { replace: false });
        setTimeout(() => handleScrollTo(item.id), 100);
      }
    } else if (item.path) {
      navigate(item.path);
      setIsOpen(false);
    }
  };

  return (
    <nav className="absolute top-0 left-0 w-full bg-transparent font-poppins mt-4 z-50 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <h1 className="text-xl md:text-2xl font-semibold text-white">
            Luxe<span className="text-yellow-400">Stone</span>
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center space-x-8 text-white font-medium">
          {menuItems.map((item) => (
            <li
              key={item.label}
              className="cursor-pointer hover:text-yellow-400 transition-all duration-200 flex items-center gap-1"
              onClick={() => handleNavigate(item)}
            >
              {item.label}
              {item.id && <ChevronDown className="w-4 h-4" />}
            </li>
          ))}
        </ul>

        {/* Contact Us Button (Desktop) */}
        <div className="hidden lg:flex">
          <button
            className="bg-yellow-400 hover:bg-yellow-500 text-[#001f3f] font-semibold px-5 py-2 rounded-md shadow-md transition-all duration-300 cursor-pointer"
            onClick={() => handleNavigate({ id: "contact" })}
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-[#001f3f]/95 backdrop-blur-md transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center space-y-4 py-6 text-white text-lg">
          {menuItems.map((item) => (
            <li
              key={item.label}
              className="cursor-pointer hover:text-yellow-400 transition-all duration-200"
              onClick={() => handleNavigate(item)}
            >
              {item.label}
            </li>
          ))}
          <li>
            <button
              className="bg-yellow-400 hover:bg-yellow-500 text-[#001f3f] font-semibold px-5 py-2 rounded-md shadow-md transition-all duration-300"
              onClick={() => handleNavigate({ id: "contact" })}
            >
              Contact Us
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
