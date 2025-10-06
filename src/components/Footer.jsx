import React from "react";
import { FaYoutube, FaTwitter, FaInstagram, FaFacebookF } from "react-icons/fa";
import logo from "../assets/images/gowheels-logo.png"; // replace with your logo path

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-300 px-6 lg:px-20 py-12 rounded-t-2xl mx-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-700 pb-10">
        {/* Logo & Newsletter */}
        <div>
          <div className="flex items-center mb-4">
            <img src={logo} alt="LIMOS Logo" className="w-50" />
          </div>
          <p className="mb-3 text-sm">Subscribe to the newsletter</p>
          <div className="flex items-center bg-gray-800 rounded-lg overflow-hidden w-56">
            <input
              type="email"
              placeholder="Email..."
              className="bg-transparent px-3 py-2 text-sm outline-none text-gray-200 w-full"
            />
            <button className="bg-gray-700 hover:bg-gray-600 px-3 py-2">
              →
            </button>
          </div>
        </div>

        {/* Top Cities */}
        <div>
          <h3 className="text-white font-semibold mb-4">Top cities</h3>
          <ul className="space-y-2 text-sm">
            <li>New York</li>
            <li>London</li>
            <li>Berlin</li>
            <li>Los Angeles</li>
            <li>Paris</li>
          </ul>
        </div>

        {/* Explore */}
        <div>
          <h3 className="text-white font-semibold mb-4">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li>Intercity rides</li>
            <li>Limousine service</li>
            <li>Chauffeur service</li>
            <li>Private car service</li>
            <li>Airport transfer</li>
          </ul>
        </div>

        {/* Intercity Rides */}
        <div>
          <h3 className="text-white font-semibold mb-4">Intercity rides</h3>
          <ul className="space-y-2 text-sm">
            <li>East Hampton – New York</li>
            <li>New York – Washington</li>
            <li>New York – Philadelphia</li>
            <li>Abu Dhabi – Dubai</li>
            <li>London – Birmingham</li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto mt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 space-y-4 md:space-y-0">
        <p>© 2025 HustleMind Co.</p>

        <div className="flex space-x-6">
          <a href="#" className="hover:text-white">
            Terms
          </a>
          <a href="#" className="hover:text-white">
            Privacy policy
          </a>
          <a href="#" className="hover:text-white">
            Legal notice
          </a>
          <a href="#" className="hover:text-white">
            Accessibility
          </a>
        </div>

        <div className="flex space-x-4 text-gray-400 text-base">
          <a href="#" className="hover:text-white">
            <FaYoutube />
          </a>
          <a href="#" className="hover:text-white">
            <FaTwitter />
          </a>
          <a href="#" className="hover:text-white">
            <FaInstagram />
          </a>
          <a href="#" className="hover:text-white">
            <FaFacebookF />
          </a>
        </div>
      </div>
    </footer>
  );
}
