import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import SwiperSlider from "./HeroSwiperSlider";

const slides = [
  {
    id: 1,
    title: "Welcome to Goldhan",
    description:
      "Manage your products, branches, and loans with ease using our smart inventory system. Simplify your workflow and focus on what matters most.",
    button: "Explore Products",
    image: "img/inventory.avif",
  },
  {
  id: 2,
  title: "Track Your Inventory in Real Time",
  description:
    "Monitor stock levels, sales, and warehouse updates instantly with Goldhan’s smart inventory tracking system.",
  button: "View Dashboard",
  image: "img/inv_slider2.avif",
},
{
  id: 3,
  title: "Boost Efficiency with Smart Insights",
  description:
    "Gain valuable analytics on product performance, optimize stock levels, and make data-driven business decisions effortlessly.",
  button: "Get Started",
  image: "img/inv_slider3.avif",
},
];

const HeroSlider = () => {
  return (
     <SwiperSlider
      slides={slides}
      autoplayDelay={4000}
      loop={true}
      showPagination={false}
      showNavigation={false}
      className="bg-white"
    />
  );
};

export default HeroSlider;
