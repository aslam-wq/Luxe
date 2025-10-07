import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: "About", id: "about" },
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
      // Scroll to section
      if (location.pathname === "/") {
        handleScrollTo(item.id);
      } else {
        navigate("/", { replace: false });
        // Wait a bit for navigation to complete, then scroll
        setTimeout(() => handleScrollTo(item.id), 100);
      }
    } else if (item.path) {
      navigate(item.path);
      setIsOpen(false);
    }
  };

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50 font-poppins">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <h1
          className="text-2xl font-bold cursor-pointer select-none"
          onClick={() => navigate("/")}
        >
          LUXE STONE
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center justify-center w-3/4 mx-auto space-x-4 md:space-x-6 lg:space-x-8 overflow-x-auto whitespace-nowrap">
          {menuItems.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-1 text-[15px] lg:text-base font-medium text-gray-700 hover:text-[#1877f2] cursor-pointer"
              onClick={() => handleNavigate(item)}
            >
              {item.label}
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  location.pathname === item.path ? "rotate-180" : "rotate-0"
                }`}
              />
            </li>
          ))}
        </ul>

        {/* Desktop Contact Button */}
        <div className="hidden lg:flex">
          <button
            className="px-4 py-2 rounded-xl border border-[#1877f2] text-[#1877f2] font-medium bg-transparent hover:bg-[#1877f2] hover:text-white transition-all duration-300"
            onClick={() =>
              handleNavigate({ id: "contact" })
            }
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-gray-800 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        } bg-white shadow-lg`}
      >
        <ul className="flex flex-col items-center space-y-4 py-6 text-gray-800 font-medium text-base">
          {menuItems.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-1 hover:text-[#1877f2] cursor-pointer"
              onClick={() => handleNavigate(item)}
            >
              {item.label}
              {item.id && <ChevronDown className="w-4 h-4" />}
            </li>
          ))}
          <li>
            <button
              className="px-4 py-2 rounded-xl border border-[#1877f2] text-[#1877f2] bg-transparent hover:bg-[#1877f2] hover:text-white transition-all duration-300"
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
