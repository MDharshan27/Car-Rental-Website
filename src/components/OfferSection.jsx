import React from "react";
import cadillac from "../assets/images/cadillac-escalade.png"; // update the image path

export default function OfferSection() {
  return (
    <section id="offer" className="px-6 lg:px-20 py-16 bg-white flex flex-col items-center">
      {/* Offer Header */}
      <div className="text-center mt-10 mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-black">
          Only today $75/day
        </h2>
        <p className="text-sm sm:text-base text-gray-600 mt-2">
          Take advantage of our hot offers, saving a significant amount <br />
          when renting a limousine
        </p>
      </div>

      {/* Offer Card */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-gray-50 rounded-2xl p-8 md:p-12 shadow-sm max-w-6xl w-full">
        {/* Left side text */}
        <div className="flex-1 mb-8 md:mb-0">
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
            Cadillac Escalade
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-700 text-sm sm:text-base">
            <li>✔ For up to 8 Passengers</li>
            <li>✔ Incredible Sound System</li>
            <li>✔ Fiber Optic Lights</li>
            <li>✔ Bar Area With Fridge</li>
            <li>✔ Tinted Windows</li>
            <li>✔ Divider With Premium Style</li>
            <li>✔ Multipurpose Designed Limo</li>
            <li>✔ Chill Air Conditioning</li>
          </ul>
          <button className="mt-8 bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition">
            Reserve Now
          </button>
        </div>

        {/* Right side image */}
        <div className="flex-1 flex justify-center">
          <img
            src={cadillac}
            alt="Cadillac Escalade"
            className="w-full max-w-md object-contain"
          />
        </div>
      </div>
    </section>
  );
}
