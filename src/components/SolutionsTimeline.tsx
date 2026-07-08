"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SolutionsTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const nodes = [
    {
      id: "esg",
      title: "ESG & BRSR",
      desc: "ESG and BRSR reporting for listed and mid-sized companies",
      labelPosition: "above",
      icon: "ESG",
      x: "15%",
      y: "35%"
    },
    {
      id: "gpcb",
      title: "GPCB Compliance",
      desc: "GPCB compliance, consents, audits, and documentation",
      labelPosition: "below",
      icon: "GPCB",
      x: "35%",
      y: "75%"
    },
    {
      id: "ecovadis",
      title: "EcoVadis Support",
      desc: "EcoVadis assessment support and score improvement",
      labelPosition: "below",
      icon: "EcoVadis",
      x: "55%",
      y: "75%"
    },
    {
      id: "cbam",
      title: "CBAM Readiness",
      desc: "CBAM readiness and emissions data for Indian exporters",
      labelPosition: "above",
      icon: "CBAM",
      x: "75%",
      y: "35%"
    },
    {
      id: "co2",
      title: "Carbon Footprint",
      desc: "Scope 1, Scope 2, and Scope 3 carbon footprint calculation",
      labelPosition: "below",
      icon: "CO₂",
      x: "90%",
      y: "75%"
    }
  ];

  useGSAP(() => {
    // 1. Calculate path length dynamically
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    
    // Set initial stroke style for drawing
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    // 2. Draw path on scroll
    gsap.to(path, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 65%",
        end: "bottom 70%",
        scrub: 0.5
      }
    });

    // 3. Staggered node reveal as timeline scrolls
    const nodeElements = containerRef.current?.querySelectorAll(".timeline-node");
    if (nodeElements && nodeElements.length > 0) {
      gsap.fromTo(
        nodeElements,
        { scale: 0.2, opacity: 0, y: 30 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%"
          }
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section
      id="timeline"
      ref={containerRef}
      style={{
        padding: "100px 0 120px 0",
        background: "var(--color-dark-green-section)",
        color: "#ffffff",
        overflow: "hidden",
        position: "relative"
      }}
    >
      <div className="container" style={{ position: "relative", zIndex: 3 }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "70px", maxWidth: "800px", margin: "0 auto 70px" }}>
          <span
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--color-mint)",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              display: "block",
              marginBottom: "12px"
            }}
          >
            Your Partner for ESG Consulting, Reporting & Sustainability Goals
          </span>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 42px)",
              color: "#ffffff",
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 800,
              lineHeight: 1.25,
              letterSpacing: "-0.5px"
            }}
          >
            Sustainability & Environmental Solutions <br />
            That Drive Growth and Compliance
          </h2>
        </div>

        {/* Desktop Interactive SVG Path Timeline */}
        <div className="desktop-timeline-container" style={{ position: "relative", height: "350px", width: "100%" }}>
          {/* SVG Connector Path */}
          <svg
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
              zIndex: 1
            }}
          >
            {/* Background path line (dimmed) */}
            <path
              d="M 0,122.5 L 180,122.5 L 420,262.5 L 660,262.5 L 900,122.5 L 1080,262.5"
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Animated drawing path line (mint green) */}
            <path
              ref={pathRef}
              d="M 0,122.5 L 180,122.5 L 420,262.5 L 660,262.5 L 900,122.5 L 1080,262.5"
              fill="none"
              stroke="var(--color-mint)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          {/* Render circular nodes and label text */}
          {nodes.map((node) => {
            const isAbove = node.labelPosition === "above";
            return (
              <div
                key={node.id}
                className="timeline-node"
                style={{
                  position: "absolute",
                  left: node.x,
                  top: node.y,
                  transform: "translate(-50%, -50%)",
                  zIndex: 2,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center"
                }}
              >
                {/* Text Label */}
                <div
                  style={{
                    position: "absolute",
                    width: "220px",
                    textAlign: "center",
                    top: isAbove ? "-85px" : "85px",
                    left: "50%",
                    transform: "translateX(-50%)"
                  }}
                >
                  <p
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "var(--color-mint)",
                      margin: "0 0 4px 0",
                      textTransform: "uppercase"
                    }}
                  >
                    {node.title}
                  </p>
                  <p
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.4,
                      color: "rgba(255, 255, 255, 0.8)",
                      fontWeight: 500,
                      margin: 0
                    }}
                  >
                    {node.desc}
                  </p>
                </div>

                {/* Circle Badge with Hover effect */}
                <div
                  style={{
                    width: "88px",
                    height: "88px",
                    borderRadius: "50%",
                    background: "#ffffff",
                    border: "4px solid var(--color-mint)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
                    cursor: "pointer",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease"
                  }}
                  className="timeline-circle"
                >
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: 800,
                      color: "var(--color-primary)",
                      fontFamily: "'Outfit', sans-serif"
                    }}
                  >
                    {node.icon}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Timeline (stacked vertically) */}
        <div className="mobile-timeline-container" style={{ display: "none", flexDirection: "column", gap: "50px", position: "relative", paddingLeft: "40px" }}>
          {/* Vertical connecting line */}
          <div
            style={{
              position: "absolute",
              left: "14px",
              top: "10px",
              bottom: "10px",
              width: "3px",
              background: "rgba(255, 255, 255, 0.15)"
            }}
          />

          {nodes.map((node) => (
            <div
              key={node.id}
              className="timeline-node"
              style={{ display: "flex", alignItems: "flex-start", gap: "20px" }}
            >
              {/* Badge */}
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  background: "#ffffff",
                  border: "2px solid var(--color-mint)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  zIndex: 2
                }}
              >
                <span style={{ fontSize: "10px", fontWeight: 800, color: "var(--color-primary)" }}>
                  {node.icon}
                </span>
              </div>
              
              {/* Description */}
              <div>
                <h4 style={{ fontSize: "14px", color: "var(--color-mint)", margin: "0 0 4px 0", fontWeight: 700 }}>
                  {node.title}
                </h4>
                <p style={{ fontSize: "14px", color: "rgba(255, 255, 255, 0.8)", margin: 0, lineHeight: 1.4 }}>
                  {node.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .desktop-timeline-container {
          display: block !important;
        }
        .mobile-timeline-container {
          display: none !important;
        }
        @media (max-width: 991px) {
          .desktop-timeline-container {
            display: none !important;
          }
          .mobile-timeline-container {
            display: flex !important;
          }
        }
        .timeline-circle:hover {
          transform: scale(1.15);
          box-shadow: 0 0 25px rgba(198, 241, 157, 0.5) !important;
        }
      `}</style>
    </section>
  );
}
