"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, Instagram, MessageCircle, Facebook, Linkedin, CornerDownRight } from "lucide-react";
import { AccentHighlight } from "./PremiumHeroHeading";

export default function Hero() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="hero"
      style={{
        height: "100vh",
        minHeight: "750px",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        background: "#eaf2ec", // Warm minty baseline
      }}
    >
      {/* Background Mountain & City Globe Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center right",
          zIndex: 1,
        }}
      >
        <source src="/videos/animate_this_image_for_hero_se.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Gentle backdrop vignette to make text highly legible */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: "40%",
          bottom: 0,
          background: "linear-gradient(to right, rgba(234, 242, 236, 0.95) 40%, rgba(234, 242, 236, 0.7) 70%, transparent 100%)",
          zIndex: 2,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 3, width: "100%" }}>
        <div style={{ maxWidth: "680px", display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="phh-root"
          >
            Enterprise Sustainability &amp; <AccentHighlight>Sustainable Growth</AccentHighlight><br />
            Advisory
          </motion.h1>

          {/* Subheading Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            style={{
              fontSize: "16.5px",
              lineHeight: 1.55,
              color: "var(--color-muted-text)",
              fontWeight: 500,
              maxWidth: "580px"
            }}
          >
            Green Minds India helps manufacturers, foundries, chemical plants, and exporters navigate GPCB consents, compute Scope 1-3 carbon footprints, and complete global compliance audits (CBAM, BRSR, EcoVadis). We turn regulatory requirements into trade advantages.
          </motion.p>

          {/* Stat Badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              fontSize: "15px",
              fontWeight: 600,
              color: "var(--color-primary)",
              opacity: 0.9
            }}
          >
            <span style={{ color: "var(--color-secondary)", fontWeight: 700 }}>100+</span> Clients
            <span style={{ color: "rgba(15, 33, 18, 0.3)" }}>|</span>
            <span style={{ color: "var(--color-secondary)", fontWeight: 700 }}>10+</span> Countries
            <span style={{ color: "rgba(15, 33, 18, 0.3)" }}>|</span>
            <span style={{ color: "var(--color-secondary)", fontWeight: 700 }}>15+</span> Industries
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.23, 1, 0.32, 1] }}
            style={{ marginTop: "12px" }}
          >
            <a
              href="#services"
              onClick={(e) => handleScrollTo(e, "#services")}
              className="btn"
              style={{
                background: "var(--color-secondary)",
                color: "#ffffff",
                padding: "16px 36px",
                fontSize: "16px",
                fontWeight: 700,
                borderRadius: "9999px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                boxShadow: "0 10px 25px rgba(15, 89, 69, 0.2)",
                transition: "all 200ms ease"
              }}
            >
              Our Services
              <span style={{ display: "flex", transform: "translateY(1px)" }}>»</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
