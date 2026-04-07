import { Car, Menu, X } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);

  return (
    <>

      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">


            <Link to="/" className="flex items-center space-x-2 text-gray-800">
              <Car className="h-6 w-6" />
              <span className="text-xl font-bold">CAR RENTAL</span>
            </Link>


            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-blue-700 transition">Home</Link>
              <Link to="/cars" className="text-gray-700 hover:text-blue-700 transition">Cars</Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-700 transition">About</Link>
            </div>


            <div className="hidden md:flex items-center space-x-4">
              <Link
                to="/login"
                className="px-3 py-1 rounded hover:bg-gray-200 transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-700 transition"
              >
                Sign Up
              </Link>
            </div>


            <div className="md:hidden">
              <button onClick={() => setMenuOpen(true)}>
                <Menu className="h-6 w-6" />
              </button>
            </div>

          </div>
        </div>
      </nav>


      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-opacity-40 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}


      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300
        ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >

        <div className="flex justify-end items-center p-4 border-b">
          <button onClick={() => setMenuOpen(false)}>
            <X className="h-6 w-6" />
          </button>
        </div>


        <div className="flex flex-col p-4 space-y-4 text-gray-700">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/cars" onClick={() => setMenuOpen(false)}>Cars</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>

          <hr />

          <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
          <Link to="/signup" onClick={() => setMenuOpen(false)}>Sign Up</Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;