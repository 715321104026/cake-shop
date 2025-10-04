import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

function Footer() {
  return (
    <section className="bg-pink-500 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* About Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Sweet Treats 🍰</h2>
          <p className="text-gray-100">
            Freshly baked cakes, brownies, and desserts made with love.  
            We bring sweetness to every celebration 🎉.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li className="hover:text-gray-200 cursor-pointer">Home</li>
            <li className="hover:text-gray-200 cursor-pointer">About Us</li>
            <li className="hover:text-gray-200 cursor-pointer">Our Menu</li>
            <li className="hover:text-gray-200 cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-semibold mb-4 ">Contact Us</h2>
          <ul className="space-y-3">
            <li className="flex items-center gap-2">
              <MdLocationOn /> 64110,Coimbatore,Tamil Nadu
            </li>
            <li className="flex items-center gap-2">
              <MdPhone /> +91 63697 05314
            </li>
            <li className="flex items-center gap-2">
              <MdEmail /> karthis@sweetstreat
            </li>
          </ul>
          {/* Social Media Icons */}
          <div className="flex gap-4 mt-4 text-xl">
            <FaFacebookF className="cursor-pointer hover:text-gray-200" />
            <FaInstagram className="cursor-pointer hover:text-gray-200" />
            <FaTwitter className="cursor-pointer hover:text-gray-200" />
            <FaLinkedinIn className="cursor-pointer hover:text-gray-200" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-pink-600 text-center py-4 text-sm">
        © {new Date().getFullYear()} Sweet Treats. All Rights Reserved.
      </div>
    </section>
  );
}

export default Footer;
