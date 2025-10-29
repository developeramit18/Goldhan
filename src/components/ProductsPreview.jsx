import React from "react";
import { Button, Typography, Tag } from "antd";
import {
  AppstoreOutlined,
  ShopOutlined,
  UserOutlined,
  DollarOutlined,
  BarChartOutlined,
  DatabaseOutlined,
} from "@ant-design/icons";

const { Title, Paragraph } = Typography;

const modules = [
  {
    id: 1,
    title: "Inventory Management",
    description:
      "Easily monitor stock levels, set alerts for low quantities, and maintain a well-organized product database with real-time updates.",
    icon: <AppstoreOutlined className="text-5xl text-blue-600" />,
    tag: "Core Module",
    image: "img/module_img1.avif",
  },
  {
    id: 2,
    title: "Branch & Warehouse Control",
    description:
      "Effortlessly handle multiple branches or warehouses, sync product data, and maintain transparency across all business locations.",
    icon: <ShopOutlined className="text-5xl text-green-600" />,
    tag: "Multi-Branch",
    image: "img/module_img2.avif",
  },
  {
    id: 3,
    title: "Customer & Supplier Records",
    description:
      "Manage customer and supplier details, view transaction history, and keep communication seamless through a unified record system.",
    icon: <UserOutlined className="text-5xl text-yellow-500" />,
    tag: "CRM",
    image: "img/module_img3.avif",
  },
  {
    id: 4,
    title: "Analytics & Insights",
    description:
      "Visualize sales, stock, and performance data in one place with dynamic charts and metrics for smarter business decisions.",
    icon: <BarChartOutlined className="text-5xl text-purple-600" />,
    tag: "Analytics",
    image: "img/module_img4.avif",
  },
  {
    id: 5,
    title: "Billing & Payments",
    description:
      "Generate professional invoices, manage transactions, and keep track of payments — all from one secure dashboard.",
    icon: <DollarOutlined className="text-5xl text-pink-600" />,
    tag: "Finance",
    image: "img/module_img5.avif",
  },
];

const ProductsPreview = () => {
  return (
    <div className="w-full py-6 sm:py-8 bg-white">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-14 px-6">
        <Title level={2} className="text-gray-800">
          Our <span className="text-blue-600">Modules</span> at a Glance
        </Title>
        <Paragraph className="text-gray-600 max-w-2xl mx-auto">
          Each module in <b>Goldhan</b> is designed to simplify your business workflow and
          provide total control over your inventory and operations.
        </Paragraph>
      </div>

      {/* Module List */}
      <div className="flex flex-col gap-6 px-0">
        {modules.map((mod, i) => (
          <div
            key={mod.id}
            className={`flex flex-col md:flex-row ${
              i % 2 === 1 ? "md:flex-row-reverse" : ""
            } items-center gap-10 bg-gray-50 p-6 md:p-10 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300`}
          >
            {/* Image Section */}
            <div className="md:w-1/2 w-full flex justify-center">
              <img
                src={mod.image}
                alt={mod.title}
                className="w-full sm:w-3/4 rounded-lg object-contain drop-shadow-md"
              />
            </div>

            {/* Content Section */}
            <div className="md:w-1/2 w-full flex flex-col space-y-4 text-center md:text-left">
              <div className="flex justify-center md:justify-start">{mod.icon}</div>
              <Title level={3} className="text-gray-800">
                {mod.title}
              </Title>
              <Paragraph className="text-gray-600">{mod.description}</Paragraph>
              <div className="flex justify-center md:justify-start">
                <Tag color="blue">{mod.tag}</Tag>
              </div>
              <div className="flex justify-center md:justify-start">
                <Button
                  type="primary"
                  size="middle"
                  className="rounded-sm"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPreview;
