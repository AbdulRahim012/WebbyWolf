"use client";

import { useEffect, useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Hero from "@/components/sections/Hero";
import BrandLogos from "@/components/sections/BrandLogos";
import ImageTextCards from "@/components/sections/ImageTextCards";
import Banner from "@/components/sections/Banner";
import RequestQuote from "@/components/sections/RequestQuote";
import Features from "@/components/sections/Features";
import Testimonials from "@/components/sections/Testimonials";
import AppDownload from "@/components/sections/AppDownload";
import NoLimits from "@/components/sections/NoLimits";
import ScenicRide from "@/components/sections/ScenicRide";
import FooterCTA from "@/components/sections/FooterCTA";
import TabsSection from "@/components/sections/TabsSection";
import CarouselSection from "@/components/sections/CarouselSection";
import FAQs from "@/components/sections/FAQs";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/Navbar";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <BrandLogos />
      <ImageTextCards />
      <Banner />
      <RequestQuote />
      <Features />
      <Testimonials />
      <AppDownload />
      <NoLimits />
      <ScenicRide />
      <FooterCTA />
      <TabsSection />
      <CarouselSection />
      <FAQs />
      <Footer />
    </main>
  );
}

