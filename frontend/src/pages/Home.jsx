import React from "react";

import HeroSection from "../components/Hero";
import AboutSection from "../components/About";
import MenuSection from "../components/MenuSection";
import GallerySection from "../components/GallerySection";
import ContactSection from "../components/ContactSection";

const Home = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <GallerySection />
      <ContactSection />
    </div>
  );
};

export default Home;
