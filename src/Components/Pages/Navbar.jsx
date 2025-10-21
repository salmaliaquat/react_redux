import React, { useState } from "react";
import { TiShoppingCart } from "react-icons/ti";
import BillSection from "./Bill";
import {useSelector} from "react-redux"

const Navbar = () => {
  const [isBillOpen, setIsBillOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#" },
    { name: "Services", href: "#" },
    { name: "Products", href: "#" },
    { name: "Contact", href: "#" },
  ];


  const cartItems = useSelector((state)=>state.Cart)

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Brand Name */}
          <div className="text-2xl font-bold text-indigo-600 cursor-pointer">
            BrandName
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            {/* Cart Button */}
            <div className="relative">
              <button
                className="relative p-2 rounded-full hover:bg-gray-100 transition"
                onClick={() => setIsBillOpen(!isBillOpen)}
              >
                <TiShoppingCart className="text-2xl hover:text-blue-600" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
                    {cartItems.length}
                  </span>
                )}
              </button>

              {/* Bill Section Dropdown */}
              {isBillOpen && (
                <div className="absolute right-0 mt-2 w-96 bg-white border rounded-lg shadow-lg z-50">
                  <BillSection  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
