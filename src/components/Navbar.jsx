import React, { useState } from "react";
import { Link } from "react-router-dom"; // ✅ import should be here

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-gray-800 bg-opacity-80 backdrop-blur-md shadow-md z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-white">Sweet Treats 🍰</h1>

        {/* Search Bar (Hidden on mobile) */}
        <div className="hidden md:flex flex-1 justify-center mx-6">
          <input
            type="text"
            placeholder="Search desserts..."
            className="w-80 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        {/* Nav Links (Desktop) */}
        <ul className="hidden md:flex space-x-8 text-lg font-medium text-white">
          <li>
            <Link to="/" className="hover:text-pink-300 transition duration-300">
              Home
            </Link>
          </li>
          <li>
            <Link to="/dessert" className="hover:text-pink-300 transition duration-300">
              Dessert
            </Link>
          </li>
          <li>
            <Link to="/cream-cake" className="hover:text-pink-300 transition duration-300">
              Birthday Cakes
            </Link>
          </li>
          <li>
            <Link to="/brownies" className="hover:text-pink-300 transition duration-300">
              Contact
            </Link>
          </li>
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Login Button (Desktop) */}
          <button className="px-4 py-2 bg-white text-pink-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition hidden md:block">
            Login
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? "✖" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-900 bg-opacity-95 text-white px-6 py-4 space-y-4">
          {/* Search Bar (Mobile) */}
          <input
            type="text"
            placeholder="Search desserts..."
            className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
          />

          {/* Links (Mobile) */}
          <ul className="space-y-4 text-lg font-medium">
            <li>
              <Link
                to="/"
                className="block hover:text-pink-300 transition duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/dessert"
                className="block hover:text-pink-300 transition duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Dessert
              </Link>
            </li>
            <li>
              <Link
                to="/cream-cake"
                className="block hover:text-pink-300 transition duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Cream Cake
              </Link>
            </li>
            <li>
              <Link
                to="/brownies"
                className="block hover:text-pink-300 transition duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Brownies
              </Link>
            </li>
          </ul>

          {/* Login Button (Mobile) */}
          <button className="w-full px-4 py-2 bg-white text-pink-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition">
            Login
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;
