import React from 'react'
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Car } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        <div>
          <Link to={"/"} className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-blue-500" />
            <span className="text-xl font-bold">Car RENTAL</span></Link>
          <p className="leading-relaxed my-4">
            Your trusted partner for premium car rentals. Experience the freedom of the road with our quality vehicles and exceptional service.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link className="hover:underline">Home</Link></li>
            <li><Link className="hover:underline">Our Cars</Link></li>
            <li><Link className="hover:underline">About Us</Link></li>
            <li><Link className="hover:underline">Contact</Link></li>
            <li><Link className="hover:underline">Terms & Conditions</Link></li>
          </ul>
        </div>


        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2">
            <li><Link className="hover:underline">Economy Cars</Link></li>
            <li><Link className="hover:underline">Luxury Vehicles</Link></li>
            <li><Link className="hover:underline">SUVs & Trucks</Link></li>
            <li><Link className="hover:underline">Electric Cars</Link></li>
            <li><Link className="hover:underline">Long-term Rentals</Link></li>
          </ul>
        </div>


        <div>
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-2">
              <Phone className="text-blue-400 w-5 h-5" /> +0 000 000 000 0
            </li>
            <li className="flex items-center gap-2">
              <Mail className="text-blue-400 w-5 h-5" /> ar@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="text-blue-400 w-5 h-5" /> Quaidabad Landhi Karachi.
            </li>
          </ul>
        </div>
      </div>


      <div className="border-t border-gray-700 mt-10 pt-6 text-sm flex flex-col sm:flex-row justify-between items-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} Car RENTAL. All rights reserved.</p>
        <div className="flex gap-4 mt-4 sm:mt-0">
          <Link className="hover:underline">Privacy Policy</Link>
          <Link className="hover:underline">Terms of Service</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer