import React from 'react'

export default function CallToAction() {
  return (
    <>
        {/* <CTA1/> */}
        <CTA2/>
        {/* <CTA3/> */}
        {/* <CTA4/> */}
        {/* <CTA5/> */}
        {/* <CTA6/> */}
    </>
  )
}

const CTA1 = () => (
  <div className="bg-linear-to-r from-blue-500 to-indigo-600 text-white py-16 px-6 text-center">
    <h2 className="text-3xl sm:text-4xl font-semibold mb-4">
      Manage Your Inventory Smarter with Goldhan
    </h2>
    <p className="text-lg text-white/90 mb-8">
      Simplify stock control, reduce errors, and increase efficiency — all in one platform.
    </p>
    <button className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg shadow hover:bg-blue-50 transition">
      Get Started Now
    </button>
  </div>
);
const CTA2 = () => (
  <div
    className="relative bg-cover bg-center text-white py-20 px-6"
    style={{ backgroundImage: "url('/img/inventory.avif')" }}
  >
    <div className="absolute inset-0 bg-black/60"></div>
    <div className="relative z-10 max-w-3xl mx-auto text-center">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">
        Take Control of Your Inventory Today
      </h2>
      <p className="text-lg mb-8 text-gray-200">
        Join thousands of businesses already using Goldhan for smarter stock management.
      </p>
      <button className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg shadow hover:bg-blue-50 transition">
      Get Started Now
    </button>
    </div>
  </div>
);
const CTA3 = () => (
  <div className="flex flex-col md:flex-row items-center justify-between bg-white py-16 px-8 max-w-6xl mx-auto">
    <div className="md:w-1/2 mb-8 md:mb-0">
      <h2 className="text-3xl font-semibold text-gray-800 mb-4">
        Ready to Scale Your Business Operations?
      </h2>
      <p className="text-gray-600 mb-6">
        Automate inventory tasks, reduce manual errors, and improve efficiency effortlessly.
      </p>
      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
        Explore Features
      </button>
    </div>
    <div className="md:w-1/2 flex justify-center">
      <img
        src="/img/inventory-cta.svg"
        alt="Inventory Management"
        className="w-80"
      />
    </div>
  </div>
);
const CTA4 = () => (
  <div className="bg-gray-50 py-20 px-6">
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center text-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
        Goldhan – The Smarter Way to Handle Inventory
      </h2>
      <p className="text-gray-600 mb-8">
        From warehouse to sales — track, manage, and optimize with real-time accuracy.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
          Request Demo
        </button>
        <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition">
          Learn More
        </button>
      </div>
    </div>
  </div>
);

import { RocketOutlined } from "@ant-design/icons";

const CTA5 = () => (
  <div className="bg-indigo-600 text-white py-16 text-center">
    <div className="flex justify-center mb-4">
      <RocketOutlined style={{ fontSize: "40px", color: "#fff" }} />
    </div>
    <h2 className="text-3xl font-semibold mb-3">Launch Your Growth with Goldhan</h2>
    <p className="text-white/80 mb-6">
      Powerful inventory insights to help you make smarter decisions faster.
    </p>
    <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg hover:bg-gray-100 font-semibold transition">
      Get Started Free
    </button>
  </div>
);

const CTA6 = () => (
  <div className="bg-gray-900 text-white py-16 px-6 text-center">
    <h2 className="text-3xl font-semibold mb-4">
      Simplify. Scale. Succeed with Goldhan.
    </h2>
    <p className="text-gray-300 mb-8">
      A single platform to handle all your products, warehouses, and operations seamlessly.
    </p>
    <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-medium transition">
      Join Goldhan Now
    </button>
  </div>
);


