import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false); // close mobile menu after click
    }
  };

  const handleHomeClick = () => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const heroSection = document.getElementById("hero");
        if (heroSection) {
          heroSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 300);
    } else {
      const heroSection = document.getElementById("hero");
      if (heroSection) {
        heroSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50 font-poppins">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <h1
          className="text-2xl font-bold cursor-pointer font-poppins"
          onClick={handleHomeClick}
        >
          LUXE STONE
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium font-poppins">
          <li
            className="hover:text-gray-700 cursor-pointer"
            onClick={handleHomeClick}
          >
            Home
          </li>
          <li
            className="hover:text-gray-700 cursor-pointer"
            onClick={() => handleScroll("services")}
          >
            Services
          </li>
          <li
            className="hover:text-gray-700 cursor-pointer"
            onClick={() => handleScroll("portfolio")}
          >
            Portfolio
          </li>
          <li
            className="hover:text-gray-700 cursor-pointer"
            onClick={() => handleScroll("contact")}
          >
            Contact
          </li>
        </ul>

        {/* Buttons */}
        <div className="hidden md:flex space-x-4">
          <button
            className="px-4 py-2 cursor-pointer rounded-xl border border-[#D13B00] text-[#D13B00] font-medium font-sans bg-transparent hover:bg-[#D13B00] hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D13B00] transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed font-poppins"
            onClick={() => handleScroll("contact")}
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg font-poppins">
          <ul className="flex flex-col items-center space-y-4 py-6 font-medium font-poppins">
            <li
              className="hover:text-gray-700 cursor-pointer"
              onClick={() => handleScroll("hero")}
            >
              Home
            </li>
            <li
              className="hover:text-gray-700 cursor-pointer"
              onClick={() => handleScroll("services")}
            >
              Services
            </li>
            <li
              className="hover:text-gray-700 cursor-pointer"
              onClick={() => handleScroll("portfolio")}
            >
              Property
            </li>
            <li
              className="hover:text-gray-700 cursor-pointer"
              onClick={() => handleScroll("contact")}
            >
              Contact
            </li>
            
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
