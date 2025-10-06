import React, { useState } from "react";
import { FaUser, FaSuitcase } from "react-icons/fa";
import sClass from "../assets/images/Benz-s.jpg";
import vClass from "../assets/images/Benz-v.jpg";
import audiA8 from "../assets/images/Audi.jpg";
import rollsRoyce from "../assets/images/Rolls-Royce.jpg";
import bmw7 from "../assets/images/BMW.jpg";
import toyotaAlphard from "../assets/images/Toyota-Alphard.jpg";
import lexusLS from "../assets/images/Lexus.jpg";
import rangeRover from "../assets/images/Range_Rover.jpg";
import hondaOdyssey from "../assets/images/Honda.jpg";
import teslaModelS from "../assets/images/Tesla.jpg";

const fleetData = [
  { id: 1, name: "Mercedes Benz S Class", image: sClass, seats: 2, luggage: 2, type: "Luxury" },
  { id: 2, name: "Mercedes Benz V Class", image: vClass, seats: 6, luggage: 4, type: "Business" },
  { id: 3, name: "Audi A8", image: audiA8, seats: 2, luggage: 2, type: "Luxury" },
  { id: 4, name: "Rolls-Royce", image: rollsRoyce, seats: 2, luggage: 2, type: "Luxury" },
  { id: 5, name: "BMW 7 Series", image: bmw7, seats: 2, luggage: 2, type: "Luxury" },
  { id: 6, name: "Toyota Alphard", image: toyotaAlphard, seats: 7, luggage: 5, type: "Business" },
  { id: 7, name: "Lexus LS", image: lexusLS, seats: 2, luggage: 2, type: "Luxury" },
  { id: 8, name: "Range Rover Vogue", image: rangeRover, seats: 5, luggage: 3, type: "Luxury" },
  { id: 9, name: "Honda Odyssey", image: hondaOdyssey, seats: 7, luggage: 4, type: "Business" },
  { id: 10, name: "Tesla Model S", image: teslaModelS, seats: 2, luggage: 2, type: "Electric" },
];

export default function Fleets() {
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(0);

  const itemsPerPage = 4;

  const filteredData =
    filter === "All"
      ? fleetData
      : fleetData.filter((car) => car.type === filter);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = currentPage * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  // Reset page to 0 if filter changes
  const handleFilter = (type) => {
    setFilter(type);
    setCurrentPage(0);
  };

  return (
    <section id="fleets" className="px-6 lg:px-20 py-16 flex flex-col items-center bg-white">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 lg:gap-32 mt-10 mb-12 max-w-6xl w-full">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-900">
            Our Fleet
            </h2>
            <p className="text-sm sm:text-base text-gray-700 max-w-md leading-relaxed">
            We offer an extensive fleet of vehicles including sedans, limousines and crossovers.
            </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
            {["All", "Luxury", "Business", "Electric"].map((type) => (
                <button
                key={type}
                onClick={() => handleFilter(type)}
                className={`px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm md:text-base font-medium transition-colors duration-200 ${
                    filter === type
                    ? "bg-black text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
                >
                {type}
                </button>
            ))}
        </div>

        {/* Fleet Cards */}
        <div className="flex flex-wrap justify-center gap-6 w-full max-w-6xl">
        {currentData.map((car) => (
            <div
            key={car.id}
            className="w-[270px] sm:w-[45%] md:w-[30%] lg:w-[22%] bg-gray-50 rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
                {/* Image */}
                <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-40 md:h-40 object-cover rounded-t-2xl"
                />

                {/* Card Content */}
                <div className="p-4">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">{car.name}</h3>
                    <div className="flex gap-4 text-gray-600 text-sm">
                        <div className="flex items-center gap-1">
                            <FaUser /> {car.seats}
                        </div>
                        <div className="flex items-center gap-1">
                            <FaSuitcase /> {car.luggage}
                        </div>
                    </div>
                </div>
            </div>
        ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex gap-4 mt-6">
            {Array.from({ length: totalPages }).map((_, index) => (
            <span
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`w-10 h-1 cursor-pointer rounded-full transition-all duration-300 ${
                currentPage === index ? "bg-black scale-x-110" : "bg-gray-300"
                }`}
            ></span>
            ))}
        </div>
    </section>
  );
}
