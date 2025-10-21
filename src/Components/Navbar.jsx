import React, { useState } from "react"
import { useSelector } from "react-redux"
import { ShoppingCart, Menu, X } from "lucide-react"
import { Link } from "react-router-dom"
import Cart from "../Components/cart/Cart"

const Navbar = () => {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Navbar */}
      <nav className="bg-blue-600 text-white shadow-md fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <Link to="/" className="text-2xl font-bold tracking-wide">
            🛍 MyStore
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6">
            <Link to="/" className="hover:text-gray-200 transition">Home</Link>
            <Link to="/products" className="hover:text-gray-200 transition">Products</Link>
            <Link to="/about" className="hover:text-gray-200 transition">About</Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex items-center md:hidden gap-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative focus:outline-none"
            >
              <ShoppingCart className="w-7 h-7" />
              {totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {totalQuantity}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Cart Button for desktop */}
          <div className="hidden md:block">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative focus:outline-none"
            >
              <ShoppingCart className="w-7 h-7" />
              {totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {totalQuantity}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-blue-700 px-6 py-4 space-y-3">
            <Link to="/" className="block hover:text-gray-200 transition">Home</Link>
            <Link to="/products" className="block hover:text-gray-200 transition">Products</Link>
            <Link to="/about" className="block hover:text-gray-200 transition">About</Link>
          </div>
        )}
      </nav>

      {/* Cart Drawer */}
      {isCartOpen && <Cart onClose={() => setIsCartOpen(false)} />}
    </>
  )
}

export default Navbar
