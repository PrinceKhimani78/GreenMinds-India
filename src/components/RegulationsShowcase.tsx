"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const regulations = {
  ghg: {
    title: "GHG Protocol Corporate Standard",
    description: "The global gold standard framework for calculating corporate greenhouse gas profiles. It provides standards and guidance for companies preparing a comprehensive GHG emissions inventory.",
    compliance: "Highly recommended as a baseline methodology before submitting data to global platforms like CDP or EcoVadis.",
    benefit: "Ensures calculations match carbon accounting math across international borders."
  },
  iso: {
    title: "ISO 14064-1:2018 Certification",
    description: "The international standard detailing specifications at the organization level for quantifying and reporting greenhouse gas emissions and removals.",
    compliance: "Required for formal third-party assurance checks and overseas legal carbon declarations.",
    benefit: "Verifiable reports establish immediate credibility with institutional investors."
  },
  brsr: {
    title: "SEBI BRSR / BRSR Core",
    description: "Securities and Exchange Board of India's ESG disclosure framework. Listed firms must report Scope 1 and Scope 2 metrics, and disclose Scope 3 value chain profiles.",
    compliance: "Mandatory for top 1,000 listed entities in India, expanding down to material supply chain nodes.",
    benefit: "Protects listed status and builds reputation with ESG mutual funds."
  },
  cbam: {
    title: "EU Carbon Border Adjustment (CBAM)",
    description: "EU custom tariff penalizing carbon-intensive goods entering Europe. Affects iron, steel, cement, aluminum, fertilizers, electricity, and hydrogen imports.",
    compliance: "Indian exporters must file quarterly actual emissions logs verified by independent assurance bodies.",
    benefit: "Prevents border custom holds and avoids steep border boundary tariff adjustments."
  },
  ecovadis: {
    title: "EcoVadis Environment Scorecard",
    description: "Global supplier sustainability evaluation. Measures actions across carbon limits, energy use, water recycling, and supplier audits.",
    compliance: "Requested by overseas enterprise buyers during procurement vendor checks.",
    benefit: "Achieving higher ratings opens doors to premium multinational supply contracts."
  }
};

interface RegulationsShowcaseProps {
  title?: React.ReactNode;
}

export default function RegulationsShowcase({ title }: RegulationsShowcaseProps) {
  const [activeTab, setActiveTab] = useState<"ghg" | "iso" | "brsr" | "cbam" | "ecovadis">("ghg");

  const defaultTitle = (
    <>
      Aligned with <span className="gradient-heading">Global Standards</span>
    </>
  );

  return (
    <motion.section
      className="section-standards-tabs"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      {/* Background radial glows and abstract elements */}
      <div className="tabs-glow-1" />
      <div className="tabs-glow-2" />

      {/* Decorative Floating Particles */}
      <div className="tabs-particle p1" />
      <div className="tabs-particle p2" />
      <div className="tabs-particle p3" />

      <div className="container" style={{ position: "relative", zIndex: 10 }}>
        {/* Section Heading */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <span className="sub-tag-line">REGULATORY COMPLIANCE</span>
          <h2 className="section-heading" style={{ marginTop: "16px" }}>
            {title || defaultTitle}
          </h2>
          <p style={{ maxWidth: "600px", margin: "16px auto 0" }}>
            Our carbon inventories strictly follow statutory and voluntary verification frameworks.
          </p>
        </div>

        <div className="standards-tab-layout">
          {/* Tab Navigation buttons */}
          <div className="standards-tab-buttons-row">
            <button
              onClick={() => setActiveTab("ghg")}
              className={`tab-link-btn ${activeTab === "ghg" ? "active" : ""}`}
            >
              GHG Protocol
            </button>
            <button
              onClick={() => setActiveTab("iso")}
              className={`tab-link-btn ${activeTab === "iso" ? "active" : ""}`}
            >
              ISO 14064
            </button>
            <button
              onClick={() => setActiveTab("brsr")}
              className={`tab-link-btn ${activeTab === "brsr" ? "active" : ""}`}
            >
              SEBI BRSR
            </button>
            <button
              onClick={() => setActiveTab("cbam")}
              className={`tab-link-btn ${activeTab === "cbam" ? "active" : ""}`}
            >
              EU CBAM
            </button>
            <button
              onClick={() => setActiveTab("ecovadis")}
              className={`tab-link-btn ${activeTab === "ecovadis" ? "active" : ""}`}
            >
              EcoVadis
            </button>
          </div>

          {/* Animated Tab Display Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="standards-tab-panel-display"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <h3>{regulations[activeTab].title}</h3>
              <p className="desc-text">{regulations[activeTab].description}</p>

              <div className="specifications-box-grid">
                <div className="spec-item">
                  <strong>Auditing Mandate</strong>
                  <p>{regulations[activeTab].compliance}</p>
                </div>
                <div className="spec-item">
                  <strong>Business Advantage</strong>
                  <p>{regulations[activeTab].benefit}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
