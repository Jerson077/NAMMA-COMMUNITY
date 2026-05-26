import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 overflow-hidden sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-8 h-8 text-green-500"
              >
                <path d="M19 16V6a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2z" />
                <path d="M10 16v4" />
                <path d="M14 16v4" />
                <path d="M10 6v4" />
                <path d="M14 6v4" />
                <path d="M10 12h4" />
              </svg>
              <span className="ml-2 text-xl font-bold text-gray-900">Community Fridge</span>
            </div>
            <p className="mt-4 text-gray-500 text-sm">
              Connecting surplus food with those in need across Chennai. Our platform helps reduce food waste and fight hunger in local communities.
            </p>
            <div className="mt-6 flex space-x-6">
              <a href="https://facebook.com" className="text-gray-400 hover:text-gray-500">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://twitter.com" className="text-gray-400 hover:text-gray-500">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-6 w-6" />
              </a>
              <a href="https://instagram.com" className="text-gray-400 hover:text-gray-500">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Navigation</h3>
            <ul className="mt-4 space-y-4">
              <li><Link to="/" className="text-base text-gray-500 hover:text-gray-900">Home</Link></li>
              <li><Link to="/fridges" className="text-base text-gray-500 hover:text-gray-900">Find Fridges</Link></li>
              <li><Link to="/donate" className="text-base text-gray-500 hover:text-gray-900">Donate</Link></li>
              <li><Link to="/about" className="text-base text-gray-500 hover:text-gray-900">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Contact</h3>
            <ul className="mt-4 space-y-4">
              <li className="flex">
                <Mail className="flex-shrink-0 h-5 w-5 text-gray-400" />
                <span className="ml-3 text-base text-gray-500">contact@communityfridge.org</span>
              </li>
              <li className="flex">
                <Phone className="flex-shrink-0 h-5 w-5 text-gray-400" />
                <span className="ml-3 text-base text-gray-500">+91 44 2345 6789</span>
              </li>
              <li>
                <Link to="/contact" className="text-base text-gray-500 hover:text-gray-900">Contact Us</Link>
              </li>
              <li>
                <Link to="/volunteer" className="text-base text-gray-500 hover:text-gray-900">Volunteer</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8">
          <p className="text-base text-gray-400 text-center">
            &copy; {new Date().getFullYear()} Community Fridge Tracker. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;