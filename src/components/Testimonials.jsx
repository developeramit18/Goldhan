import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Card, Avatar, Rate } from "antd";
import { UserOutlined } from "@ant-design/icons";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Store Manager",
    feedback:
      "Goldhan has transformed how we manage our stock. The dashboard is clean, intuitive, and saves me hours every week!",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    rating: 5,
  },
  {
    id: 2,
    name: "Sneha Patel",
    role: "Business Owner",
    feedback:
      "Managing inventory and multiple branches is so much easier now. Goldhan gives me complete control over everything.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 4,
  },
  {
    id: 3,
    name: "Amit Kumar",
    role: "Admin",
    feedback:
      "A complete solution for product and loan tracking! The analytics part is especially helpful for growth insights.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
  },
  {
    id: 4,
    name: "Priya Singh",
    role: "Accountant",
    feedback:
      "The billing and reports section is fantastic. It’s smooth, modern, and makes financial management a breeze.",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    rating: 5,
  },
  {
    id: 5,
    name: "Dilip Kumar",
    role: "HR Manager",
    feedback:
      "The billing and reports section is fantastic. It’s smooth, modern, and makes financial management a breeze.",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    rating: 4,
  },
  {
    id: 6,
    name: "Zara Khan",
    role: "Sales Manger",
    feedback:
      "The billing and reports section is fantastic. It’s smooth, modern, and makes financial management a breeze.",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <div className="w-full py-16 bg-linear-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto text-center mb-10 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
          What Our <span className="text-blue-600">Clients Say</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Hear from businesses and professionals who trust Goldhan for their
          inventory and management needs.
        </p>
      </div>

      {/* ✅ Swiper Slider */}
      <Swiper
        modules={[ Autoplay]}
        spaceBetween={30}
        slidesPerView={1.4}
        centeredSlides={true}
        loop={true}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 1.2 },
          1024: { slidesPerView: 1.4 },
        }}
        className="max-w-5xl mx-auto px-6"
      >
        {testimonials.map((t) => (
          <SwiperSlide key={t.id}>
            <Card
              className="rounded-sm shadow-lg hover:shadow-2xl transition-all duration-300 bg-white/90 backdrop-blur-sm"
              style={{ minHeight: 260 }}
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <Avatar
                  size={70}
                  src={t.avatar}
                  icon={<UserOutlined />}
                  className="shadow-md"
                />
                <Rate disabled defaultValue={t.rating} />
                <p className="text-gray-600 italic leading-relaxed px-2">
                  “{t.feedback}”
                </p>
                <h3 className="text-lg font-semibold text-gray-800">
                  {t.name}
                </h3>
                <span className="text-sm text-gray-500">{t.role}</span>
              </div>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Testimonials;
