import React from "react";
import { FaMobileAlt, FaCar, FaUsers, FaDollarSign } from "react-icons/fa";

export default function Whyus() {
  const features = [
    {
      title: "Easy Online Booking",
      description:
        "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
      icon: <FaMobileAlt size={60} />,
      iconBg: "bg-gray-100",
      iconColor: "text-black",
    },
    {
      title: "Professional Drivers",
      description:
        "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
      icon: <FaUsers size={60} />,
      iconBg: "bg-black",
      iconColor: "text-white",
    },
    {
      title: "Variety of Cars Brands",
      description:
        "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
      icon: <FaCar size={60} />,
      iconBg: "bg-gray-100",
      iconColor: "text-black",
    },
    {
      title: "Online Payment",
      description:
        "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
      icon: <FaDollarSign size={60} />,
      iconBg: "bg-black",
      iconColor: "text-white",
    },
  ];

  return (
    <section className="px-6 lg:px-20 py-16 flex flex-col items-center bg-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 lg:gap-32 mt-10 mb-12 max-w-6xl w-full">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-900">
          Why Choose Us
        </h2>
        <p className="text-sm sm:text-base text-gray-700 max-w-md leading-relaxed">
          At LIMOS we pride ourselves in delivering extensive services to fulfill all of your needs with first-rate customer care.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 max-w-6xl w-full">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center gap-4"
          >
            {/* Icon Box */}
            <div
              className={`w-30 h-30 flex items-center justify-center rounded-lg ${feature.iconBg}`}
            >
              <span className={`${feature.iconColor}`}>{feature.icon}</span>
            </div>

            {/* Title */}
            <h3 className="font-semibold text-lg">{feature.title}</h3>

            {/* Description */}
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
