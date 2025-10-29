import { CheckCircleOutlined, SafetyCertificateOutlined, TeamOutlined, ThunderboltOutlined } from "@ant-design/icons";
import AppHeader from "common/Header";
import CallToAction from "components/CallToAction";
import Footer from "components/Footer";
import HeroSlider from "components/HeroSlider";
import KeyFeatures from "components/KeyFeatures";
import ProductsPreview from "components/ProductsPreview";
import Testimonials from "components/Testimonials";
import WhyChooseSection from "components/WhyChooseSection";
import React from "react";

export default function HomePage() {
  return (
    <div>
      <AppHeader />
      <div className="w-full max-w-7xl mx-auto h-full">
        <HeroSlider/>
        <WhyChooseSection/>
        <KeyFeatures/>
        <ProductsPreview/>
        <Testimonials/>
        <CallToAction/>
        <Footer/>
      </div>
    </div>
  );
}
