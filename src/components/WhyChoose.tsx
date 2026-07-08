"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function WhyChoose() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedIdx, setExpandedIdx] = useState<number>(6); // Defaults to "Passionate About Sustainability"

  const bulletPoints = [
    "Compliance-first sustainability frameworks aligned with Indian and global regulations",
    "Practical, audit-ready documentation instead of high-level advisory outputs",
    "Experience across ESG, carbon accounting, pollution control, and supply-chain sustainability"
  ];

  const accordionItems = [
    {
      title: "Tailored Solutions for Every Business",
      content: "We understand that every company has unique ESG challenges. We customize our audit guidelines and footprint estimators to match your specific industry operations and supply chain realities."
    },
    {
      title: "Expertise Across Key Sustainability Areas",
      content: "Our team consists of certified energy auditors, carbon specialists, GPCB compliance officers, and ESG report writers, providing deep sector knowledge across environmental compliance."
    },
    {
      title: "Proactive Compliance Support",
      content: "Stay ahead of regulatory deadlines. We monitor updates in SEBI mandate directives, GPCB pollution control guidelines, and CBAM import taxation thresholds, keeping your business fully compliant."
    },
    {
      title: "Commitment to Global Standards",
      content: "Our calculations strictly follow globally accepted standard protocols like the GHG Protocol Corporate Standard, ISO 14064, and GRI reporting frameworks."
    },
    {
      title: "Comprehensive Support From Start to Finish",
      content: "From initial data ingestion to final board approvals and regulatory clearances, we stand by your organization through every phase of your environmental audits."
    },
    {
      title: "Transparent and Collaborative Approach",
      content: "We build white-box calculators where you can inspect audit emissions factors and source methodologies, establishing full data trust for all internal and external stakeholders."
    },
    {
      title: "Passionate About Sustainability",
      content: "Our work is driven by a deep commitment to environmental stewardship. We strive to make sustainability an intuitive, profitable business choice that adds long-term enterprise value."
    }
  ];

  useGSAP(() => {
    // 1. Stagger left-column contents (Tagline, Title, Description, and Bullet items)
    gsap.fromTo(
      [".why-choose-tagline", ".why-choose-title", ".why-choose-desc", ".why-choose-bullet"],
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        }
      }
    );

    // 2. Stagger right-column accordion list
    const accordions = containerRef.current?.querySelectorAll(".why-choose-accordion");
    if (accordions && accordions.length > 0) {
      gsap.fromTo(
        accordions,
        { opacity: 0, y: 25, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1.0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".why-choose-grid",
            start: "top 75%"
          }
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section
      id="why-choose"
      ref={containerRef}
      style={{
        padding: "100px 0",
        background: "linear-gradient(135deg, #0f5945 0%, #0b3a2a 100%)",
        color: "#ffffff",
        overflow: "hidden",
        position: "relative"
      }}
    >
      {/* Background Dots Patterns (from figma) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "250px",
          height: "250px",
          backgroundImage: "url('/images/pattern-dots.png')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          opacity: 0.15,
          pointerEvents: "none"
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "250px",
          height: "250px",
          backgroundImage: "url('/images/pattern-dots.png')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          opacity: 0.15,
          pointerEvents: "none"
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 3 }}>
        <div className="why-choose-grid">
          {/* Left Column: Key Copy Text */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
            <span
              className="why-choose-tagline"
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "var(--color-mint)",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                display: "block"
              }}
            >
              Sustainability Consulting in India
            </span>

            <h2
              className="why-choose-title"
              style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                color: "#ffffff",
                fontFamily: "'Outfit', sans-serif",
                lineHeight: 1.2,
                fontWeight: 800,
                letterSpacing: "-0.5px"
              }}
            >
              Why Choose <br />
              GreenMinds?
            </h2>

            <p
              className="why-choose-desc"
              style={{
                fontSize: "16px",
                lineHeight: 1.6,
                color: "rgba(255, 255, 255, 0.8)",
                margin: 0
              }}
            >
              At GreenMinds India, we go beyond traditional sustainability consulting; we act as long-term partners in your ESG, compliance, and environmental goals. Our technical expertise, sector-wide experience, and commitment to practical solutions make it easier for businesses to strengthen compliance, reduce risk, and accelerate their sustainability journey with confidence.
            </p>

            {/* Bullet points checklist */}
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "16px", marginTop: "12px" }}>
              {bulletPoints.map((bullet, idx) => (
                <li
                  key={idx}
                  className="why-choose-bullet"
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    fontSize: "15px",
                    lineHeight: 1.5,
                    color: "rgba(255, 255, 255, 0.9)"
                  }}
                >
                  <span
                    style={{
                      background: "rgba(198, 241, 157, 0.2)",
                      borderRadius: "50%",
                      width: "24px",
                      height: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--color-mint)",
                      flexShrink: 0,
                      marginTop: "2px"
                    }}
                  >
                    <Check size={14} />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Interactive Accordion */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {accordionItems.map((item, idx) => {
              const isExpanded = expandedIdx === idx;
              return (
                <div
                  key={item.title}
                  className="why-choose-accordion"
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: isExpanded ? "1px solid rgba(198, 241, 157, 0.3)" : "1px solid rgba(255, 255, 255, 0.1)",
                    background: isExpanded ? "rgba(198, 241, 157, 0.12)" : "rgba(255, 255, 255, 0.05)",
                    transition: "all 300ms cubic-bezier(0.23, 1, 0.32, 1)",
                    boxSizing: "border-box"
                  }}
                >
                  {/* Accordion Trigger header */}
                  <button
                    onClick={() => setExpandedIdx(isExpanded ? -1 : idx)}
                    style={{
                      width: "100%",
                      padding: "16px 20px",
                      background: "transparent",
                      border: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      color: "#ffffff",
                      cursor: "pointer",
                      fontSize: "15px",
                      fontWeight: 700,
                      textAlign: "left"
                    }}
                  >
                    <span>{item.title}</span>
                    <motion.span
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ display: "inline-flex", color: isExpanded ? "var(--color-mint)" : "inherit" }}
                    >
                      <ChevronDown size={18} />
                    </motion.span>
                  </button>

                  {/* Accordion Expandable Content details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div
                          style={{
                            padding: "0 20px 20px 20px",
                            fontSize: "14px",
                            lineHeight: 1.6,
                            color: "rgba(255, 255, 255, 0.8)",
                            background: "transparent"
                          }}
                        >
                          {item.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .why-choose-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 60px;
        }
        .why-choose-accordion {
          transition: transform 250ms cubic-bezier(0.23, 1, 0.32, 1), border-color 250ms cubic-bezier(0.23, 1, 0.32, 1) !important;
        }
        @media (hover: hover) and (pointer: fine) {
          .why-choose-accordion:hover {
            border-color: rgba(198, 241, 157, 0.4) !important;
          }
        }
        .why-choose-accordion:active {
          transform: scale(0.99) !important;
        }
        @media (min-width: 992px) {
          .why-choose-grid {
            grid-template-columns: 0.95fr 1.05fr;
            gap: 80px;
          }
        }
      `}</style>
    </section>
  );
}
