"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutESG from "@/components/AboutESG";
import SolutionsTimeline from "@/components/SolutionsTimeline";
import ServicesSection from "@/components/ServicesSection";
import WhyChoose from "@/components/WhyChoose";
import Testimonials from "@/components/Testimonials";
import BlogsSection from "@/components/BlogsSection";
import ContactBanner from "@/components/ContactBanner";
import Calculator from "@/components/Calculator";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import FloatingContacts from "@/components/FloatingContacts";
import Preloader from "@/components/Preloader";
import gsap from "gsap";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";

      // Initialize staggered entrance sequence once preloader unblocks the view
      const entranceTl = gsap.timeline({ delay: 0.1 });
      
      // Set initial invisible state to prevent flash
      entranceTl.set(["header", "#hero h1", "#hero p", "#hero .btn"], {
        opacity: 0,
      });

      entranceTl.to("header", {
        y: 0,
        opacity: 1,
        duration: 1.0,
        ease: "power4.out",
      })
      .fromTo("#hero h1", 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" },
        "-=0.6"
      )
      .fromTo("#hero p", 
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" },
        "-=0.8"
      )
      .fromTo("#hero .btn", 
        { scale: 0.85, opacity: 0 },
        { scale: 1.0, opacity: 1, duration: 0.8, ease: "back.out(1.6)" },
        "-=0.6"
      );
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  return (
    <>
      {/* Premium Loader */}
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

      {/* Smooth momentum scrolling controller */}
      <SmoothScroll />

      {/* Global interactive pop-up floating contacts bar */}
      <FloatingContacts />

      {/* Navigation Header */}
      <Header />

      {/* Main content elements */}
      <main style={{ minHeight: "100vh" }}>
        {/* Hero Section */}
        <Hero />

        {/* About ESG Strategy Section */}
        <AboutESG />

        {/* Solutions connecting timeline pathway */}
        <SolutionsTimeline />

        {/* Services Section */}
        <ServicesSection />

        {/* Why Choose us section */}
        <WhyChoose />

        {/* Client Testimonials */}
        <Testimonials />

        {/* Blogs & Insights */}
        <BlogsSection />

        {/* Interactive Estimator Calculator */}
        <Calculator />

        {/* Contact Banner & Subscription */}
        <ContactBanner />
      </main>

      {/* Footer Details */}
      <Footer />
    </>
  );
}
