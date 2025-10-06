import React from 'react';
import heroImage from '../assets/images/hero-car.jpg';

export default function Hero() {
  return (
    <section id="hero" className="relative ">
      {/* Background Image */}
      <div
        className="absolute top-20 right-5 left-5 bottom-10 rounded-xl bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      ></div>

      {/* Overlay */}
      <div
        className="absolute top-20 right-5 left-5 bottom-10 rounded-xl"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      ></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-[100vh] px-4 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight">
          Drive Your Dream Car Today
        </h1>
        <p className="mt-4 px-6 sm:px-6 md:px-0 text-[12px] sm:text-sm md:text-base lg:text-lg text-white max-w-full sm:max-w-md lg:max-w-xl font-extralight">
            Rent premium cars at affordable prices. Fast, easy, and reliable service for all your travel needs.
        </p>

        <div className="mt-6 sm:mt-8">
        <a
            href="#fleet"
            className="inline-block px-5 sm:px-8 py-2 sm:py-3 border border-white text-white font-semibold rounded-lg bg-transparent hover:bg-black/40 hover:backdrop-blur-sm hover:text-white transition duration-300"
        >
            See Fleets
        </a>
        </div>
      </div>
    </section>
  );
}
