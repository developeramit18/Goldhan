import React from 'react'

export default function Footer() {
  return (
    <>
      {/* <Footer1/>
      <Footer2/>
      <Footer3/>
      <Footer4/>
      <Footer5/>
      <Footer6/> */}
      <Footer7/>
    </>
  )
}
const Footer1 = () => (
  <footer className="bg-gray-900 text-gray-300 py-12 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {/* Company */}
      <div>
        <h3 className="text-white text-xl font-semibold mb-4">Goldhan</h3>
        <p className="text-gray-400 text-sm">
          Smart Inventory Management System that simplifies your workflow,
          automates tracking, and enhances productivity.
        </p>
      </div>

      {/* Links */}
      <div>
        <h4 className="text-white font-semibold mb-3">Quick Links</h4>
        <ul className="space-y-2">
          <li><a href="#" className="hover:text-white">Home</a></li>
          <li><a href="#" className="hover:text-white">Products</a></li>
          <li><a href="#" className="hover:text-white">About</a></li>
          <li><a href="#" className="hover:text-white">Contact</a></li>
        </ul>
      </div>

      {/* Resources */}
      <div>
        <h4 className="text-white font-semibold mb-3">Resources</h4>
        <ul className="space-y-2">
          <li><a href="#" className="hover:text-white">Help Center</a></li>
          <li><a href="#" className="hover:text-white">Documentation</a></li>
          <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
        </ul>
      </div>

      {/* Newsletter */}
      <div>
        <h4 className="text-white font-semibold mb-3">Stay Updated</h4>
        <form className="flex flex-col sm:flex-row gap-2">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 rounded-md text-gray-900 outline-none"
          />
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
            Subscribe
          </button>
        </form>
      </div>
    </div>

    <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-4">
      © {new Date().getFullYear()} Goldhan. All rights reserved.
    </div>
  </footer>
);
const Footer2 = () => (
  <footer className="relative bg-linear-to-r from-blue-600/90 to-indigo-700/90 text-white backdrop-blur-lg py-10 px-6">
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
      <h2 className="text-2xl font-semibold">Goldhan</h2>
      <ul className="flex flex-wrap justify-center gap-6">
        {["Home", "Products", "About", "Contact"].map((link) => (
          <li key={link}>
            <a href="#" className="hover:underline text-white/90">{link}</a>
          </li>
        ))}
      </ul>
      <p className="text-sm text-white/70">
        © {new Date().getFullYear()} Goldhan. Manage Smart, Grow Smart.
      </p>
    </div>
  </footer>
);

import { FacebookFilled, TwitterSquareFilled, LinkedinFilled } from "@ant-design/icons";

const Footer3 = () => (
  <footer className="bg-[#0d1117] text-gray-400 py-12 px-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10">
      <div>
        <h3 className="text-white text-xl font-bold mb-4">Goldhan</h3>
        <p>Empowering businesses with modern inventory management and analytics.</p>
      </div>

      <div>
        <h4 className="text-white font-semibold mb-3">Company</h4>
        <ul className="space-y-2">
          <li><a href="#" className="hover:text-white">About Us</a></li>
          <li><a href="#" className="hover:text-white">Careers</a></li>
          <li><a href="#" className="hover:text-white">Support</a></li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-semibold mb-3">Follow Us</h4>
        <div className="flex gap-4 text-2xl">
          <FacebookFilled className="hover:text-blue-500 cursor-pointer" />
          <TwitterSquareFilled className="hover:text-sky-400 cursor-pointer" />
          <LinkedinFilled className="hover:text-blue-400 cursor-pointer" />
        </div>
      </div>
    </div>
    <p className="text-center text-gray-600 mt-10 text-sm">
      © {new Date().getFullYear()} Goldhan. All Rights Reserved.
    </p>
  </footer>
);

const Footer4 = () => (
  <footer className="relative  py-10 text-center bg-linear-to-b from-white via-blue-50 to-blue-100">
    <h3 className="text-2xl font-semibold text-blue-700 mb-2">Goldhan</h3>
    <p className="text-gray-700 mb-4 text-sm sm:text-base">
      Simplify your inventory, amplify your business.
    </p>

    <ul className="flex justify-center flex-wrap gap-6 text-gray-700 text-sm sm:text-base mb-6">
      {["Home", "Products", "About", "Contact"].map((link) => (
        <li key={link}>
          <a href="#" className="hover:text-blue-700 transition">{link}</a>
        </li>
      ))}
    </ul>

    <p className="text-gray-600 mt-8 text-xs sm:text-sm">
      © {new Date().getFullYear()} Goldhan — Manage Smart. Grow Fast.
    </p>
  </footer>
);



const Footer5 = () => (
  <footer className="relative bg-linear-to-r from-indigo-500 to-blue-600 text-white pt-16 pb-10">
    <svg
      className="absolute top-0 left-0 w-full"
      viewBox="0 0 1440 320"
      fill="none"
    >
      <path
        fill="#fff"
        fillOpacity="0.2"
        d="M0,160L80,138.7C160,117,320,75,480,74.7C640,75,800,117,960,149.3C1120,181,1280,203,1360,213.3L1440,224L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"
      ></path>
    </svg>
    <div className="relative z-1 max-w-6xl mx-auto text-center">
      <h3 className="text-2xl font-semibold mb-2">Goldhan</h3>
    <p className="text-white/80 mb-4">Simplify your inventory, amplify your business.</p>
    <ul className="flex justify-center space-x-6 text-gray-600 text-sm mb-6">
      <li><a href="#" className="hover:text-blue-600">Home</a></li>
      <li><a href="#" className="hover:text-blue-600">Products</a></li>
      <li><a href="#" className="hover:text-blue-600">About</a></li>
      <li><a href="#" className="hover:text-blue-600">Contact</a></li>
    </ul>
    <p className="text-gray-400 text-xs">
      © {new Date().getFullYear()} Goldhan. Crafted with ❤️ by Amit Chahar.
    </p>
    </div>
  </footer>
);
const Footer6 = () => (
  <footer className="bg-gray-950 text-gray-300 py-10 px-6 border-t-4 border-blue-500">
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center">
      <h3 className="text-white text-2xl font-bold">Goldhan</h3>
      <ul className="flex flex-wrap gap-6 text-sm mt-4 sm:mt-0">
        {["Home", "Products", "About", "Contact"].map((item) => (
          <li key={item}>
            <a href="#" className="hover:text-blue-400 transition">{item}</a>
          </li>
        ))}
      </ul>
    </div>
    <p className="text-center text-gray-500 mt-8 text-sm">
      © {new Date().getFullYear()} Goldhan — Manage Smart. Grow Fast.
    </p>
  </footer>
);
import { MailOutlined, PhoneOutlined, EnvironmentOutlined } from "@ant-design/icons";
import { Link } from 'react-router-dom';

const Footer7 = () => (
  <footer className="bg-gray-100 text-gray-700 py-12 px-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
      <div>
        <h3 className="text-blue-600 text-xl font-semibold mb-4">Goldhan</h3>
        <p className='text-sm'>
          Your all-in-one solution for seamless inventory and product management.
        </p>
      </div>

      <div>
        <h4 className="font-semibold mb-3">Contact Us</h4>
        <p className="flex items-center gap-2 text-sm"><PhoneOutlined /> +91 98765 43210</p>
        <p className="flex items-center gap-2 text-sm"><MailOutlined /> support@goldhan.com</p>
        <p className="flex items-center gap-2 text-sm"><EnvironmentOutlined /> Agra, India</p>
      </div>

      <div>
        <h4 className="font-semibold mb-3">Quick Links</h4>
        <ul className="space-y-1 text-sm">
          <li><Link to="/" className="hover:text-blue-600">Home</Link></li>
          <li><Link to="/" className="hover:text-blue-600">Products</Link></li>
          <li><Link to="/" className="hover:text-blue-600">About</Link></li>
          <li><Link to="/" className="hover:text-blue-600">Contact</Link></li>
        </ul>
      </div>
    </div>
    <p className="text-center text-gray-500 mt-8 text-sm">
      © {new Date().getFullYear()} Goldhan — Manage Smart. Grow Fast.
    </p>
  </footer>
);




