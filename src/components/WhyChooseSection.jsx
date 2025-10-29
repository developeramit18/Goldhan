import {
  CheckCircleOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import React from "react";

export default function WhyChooseSection() {
  return (
    <div className="w-full h-auto py-12 bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <div className="flex justify-center">
        <img
          src="img/whychoose2.avif"
          alt="Why Choose Goldhan"
          className="w-[85%] md:w-[90%] object-contain rounded-lg shadow-md"
        />
      </div>

      {/* ✅ Right Side Content */}
      <div className="flex flex-col px-6 md:px-10 space-y-5 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Why Choose <span className="text-blue-600">Goldhan</span>
        </h2>

        <p className="text-gray-600 max-w-lg leading-relaxed">
          Goldhan provides an advanced and secure platform to manage your gold
          loan and inventory operations effortlessly. From product tracking to
          branch management — everything in one place.
        </p>

        {/* ✅ Feature List */}
        <ul className="space-y-4">
          {
            <FeaturePoint
              icon={<CheckCircleOutlined />}
              title={"Smart Inventory Management"}
              description={
                "Keep track of all your products, branches, and categories in real-time with automated updates."
              }
            />
          }
          {
            <FeaturePoint
              icon={<SafetyCertificateOutlined />}
              title={"Trusted & Secure Platform"}
              description={
                "Your data is protected with advanced encryption, ensuring complete privacy and reliability."
              }
            />
          }
          {
            <FeaturePoint
              icon={<ThunderboltOutlined />}
              title={"Fast Loan Processing"}
              description={
                "Experience quick loan approvals and instant updates for better customer satisfaction."
              }
            />
          }
          {
            <FeaturePoint
              icon={<TeamOutlined />}
              title={"Multi-Branch Collaboration"}
              description={
                "Manage multiple branches and team members with ease under one centralized system."
              }
            />
          }
        </ul>
      </div>
    </div>
  );
}

const FeaturePoint = ({ icon, title, description }) => {
  return (
    <li className="flex items-start gap-3">
      <div className="text-blue-600 text-xl mt-1">{icon}</div>
      <div>
        <h4 className="font-semibold text-gray-800">{title}</h4>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </li>
  );
};
