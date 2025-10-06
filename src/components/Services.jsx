import React from "react";
import airportImg from "../assets/images/Airport-rent.jpg";
import tripImg from "../assets/images/Trip-rent.jpg";
import weddingImg from "../assets/images/Wedding-rent.jpg";
import meetingImg from "../assets/images/Meeting-rent.jpg";

const services = [
  {
    title: "Airport transfers",
    description:
      "With additional meet and flight tracking in case of delays, our courteous drivers will ensure your airport transfer is seamless.",
    image: airportImg,
  },
  {
    title: "Intercity trips",
    description:
      "Your preferred solution for travelling between cities with chauffeurs who offer the most comfortable travel experience.",
    image: tripImg,
  },
  {
    title: "Wedding events",
    description:
      "Our friendly and attentive service combined with our stylish fleet will make sure your special day stays stress-free.",
    image: weddingImg,
  },
  {
    title: "Business Meeting",
    description:
      "Focus on your meeting and your clients while our chauffeurs take care of your transportation needs in a luxurious way.",
    image: meetingImg,
  },
];

export default function Services() {
  return (
    <section id="services" className="px-6 lg:px-20 py-16 flex flex-col items-center bg-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 lg:gap-32 mt-10 mb-12 max-w-6xl w-full">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-900">
          Services
        </h2>
        <p className="text-sm sm:text-base text-gray-700 max-w-md leading-relaxed">
          We invite you to try our services, and we personally guarantee that
          you will be completely satisfied.
        </p>
      </div>

      {/* Service Cards */}
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl w-full">
        {services.map((service, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row bg-gray-50 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full md:w-1/2 h-56 md:h-auto object-cover"
            />
            <div className="p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-medium mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
              </div>
              <button className= " border border-black text-black px-4 py-2 rounded-md w-fit hover:bg-black hover:text-white transition-colors">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
