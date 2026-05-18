"use client"; // 1. YEH LINE SABSE ZAROORI HAI

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link
            href="/"
            className="flex flex-col items-start select-none group"
          >
            <div className="flex items-center space-x-2">
              <div className="relative w-20 h-15 flex items-center justify-center">
                <img
                  src="/logo.webp"
                  alt="CarYaati Logo"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
            </div>
          </Link>
          {/* Center/Right: Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-8 font-medium text-gray-800">
            <Link
              href="#demo-video"
              className="hover:text-amber-500 transition-colors"
            >
              Demo Video
            </Link>
            <Link
              href="#features"
              className="hover:text-amber-500 transition-colors"
            >
              Features
            </Link>
            <Link
              href="#videos"
              className="hover:text-amber-500 transition-colors"
            >
              Videos
            </Link>
            <Link
              href="#pricing"
              className="hover:text-amber-500 transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="#contact"
              className="hover:text-amber-500 transition-colors"
            >
              Contact Us
            </Link>

            {/* Highlighted Link */}
            <Link
              href="#rent"
              className="text-amber-500 font-semibold hover:text-amber-600 transition-colors"
            >
              Rent a Car
            </Link>
          </div>

          {/* Right: CTA Button (Desktop) */}
          <div className="hidden md:flex items-center">
            <button className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-6 py-3 rounded-xl flex items-center space-x-2 shadow-md shadow-amber-500/20 transition-all transform hover:-translate-y-0.5">
              <ShoppingCart size={18} />
              <span>Get Demo</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-amber-500 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu (Dropdown) */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 space-y-3 shadow-lg">
          <Link
            href="#demo-video"
            className="block py-2 text-gray-800 hover:text-amber-500 font-medium"
          >
            Demo Video
          </Link>
          <Link
            href="#features"
            className="block py-2 text-gray-800 hover:text-amber-500 font-medium"
          >
            Features
          </Link>
          <Link
            href="#videos"
            className="block py-2 text-gray-800 hover:text-amber-500 font-medium"
          >
            Videos
          </Link>
          <Link
            href="#pricing"
            className="block py-2 text-gray-800 hover:text-amber-500 font-medium"
          >
            Pricing
          </Link>
          <Link
            href="#contact"
            className="block py-2 text-gray-800 hover:text-amber-500 font-medium"
          >
            Contact Us
          </Link>
          <Link
            href="#rent"
            className="block py-2 text-amber-500 font-semibold"
          >
            Rent a Car
          </Link>
          <div className="pt-2">
            <button className="w-full bg-amber-500 text-white font-bold py-3 rounded-xl flex items-center justify-center space-x-2">
              <ShoppingCart size={18} />
              <span>Get Demo</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
