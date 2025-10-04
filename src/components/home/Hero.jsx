import React from "react";

function Hero() {
  return (
    <main className="flex-1">
      <section
        className="relative h-screen flex items-center justify-center text-center px-10 py-24"
        style={{
          backgroundImage:
            "url('https://www.bhg.com/thmb/U9Mr9qfRxmopussDaqXIh9Dcph8=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/BHG-How-to-Make-a-Cake-5666606-hero-01_0987-bb3de75f2e8d478b8211d02126e33fbf.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-2xl px-6">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg">
            Welcome to Sweet Treats
          </h2>
          <p className="text-lg md:text-xl text-gray-200 mb-8">
            Discover our delicious collection of cakes, brownies, and desserts
            made with love.
          </p>
          <button className="px-8 py-3 bg-pink-500 text-white font-semibold rounded-lg shadow hover:bg-pink-600 transition">
            Explore Menu
          </button>
        </div>
      </section>
    </main>
  );
}

export default Hero;
