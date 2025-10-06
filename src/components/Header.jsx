import React, { useState } from "react";
import logo from "../assets/images/header-logo.png";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // Function to handle smooth scrolling
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false); // close mobile menu after clicking
    }
  };

  return (
    <header className="bg-white fixed w-full z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img src={logo} alt="Car Rental Logo" className="h-10 w-auto" />
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8 items-center">
            <button
              onClick={() => handleScroll("hero")}
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Home
            </button>
            <button
              onClick={() => handleScroll("services")}
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Services
            </button>
            <button
              onClick={() => handleScroll("fleets")}
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Fleet
            </button>
            <button
              onClick={() => handleScroll("offer")}
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Offers
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(true)}>
              <HiOutlineMenu className="h-6 w-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-500 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Sliding Sidebar Menu */}
      <nav
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-md z-50 transform transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close Button inside Sidebar */}
        <div className="flex justify-end p-4">
          <button onClick={() => setIsOpen(false)}>
            <HiOutlineX className="h-6 w-6 text-gray-700" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col p-6 space-y-6 text-center mt-6">
          <button
            onClick={() => handleScroll("hero")}
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Home
          </button>
          <button
            onClick={() => handleScroll("services")}
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Services
          </button>
          <button
            onClick={() => handleScroll("fleets")}
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Fleet
          </button>
          <button
            onClick={() => handleScroll("offer")}
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Offers
          </button>
        </div>
      </nav>
    </header>
  );
}
