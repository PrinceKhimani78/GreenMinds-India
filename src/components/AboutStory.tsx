"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  const milestones = [
    {
      year: "2016",
      title: "Company Founded",
      subtitle: "Regulatory Consent Advisory in Gujarat",
      desc: "Launched in Rajkot to support local manufacturing units navigating state environmental compliance (GPCB consents, CTE/CTO filings). Built on a commitment of technical accuracy and local trust.",
      gradient: "linear-gradient(135deg, rgba(15, 89, 69, 0.05) 0%, rgba(198, 241, 157, 0.05) 100%)"
    },
    {
      year: "2019",
      title: "First ESG Project",
      subtitle: "Scope 1 & 2 Carbon Footprint Audits",
      desc: "Expanded compliance frameworks into greenhouse gas accounting. Completed our first major industrial carbon footprint audit and introduced ISO 14001 environmental management system consulting.",
      gradient: "linear-gradient(135deg, rgba(5, 150, 105, 0.05) 0%, rgba(198, 241, 157, 0.05) 100%)"
    },
    {
      year: "2021",
      title: "Scale Sustainability",
      subtitle: "Value Chain & SEBI BRSR Reporting",
      desc: "Pioneered early adoption support for SEBI’s BRSR Core disclosure models. Formulated data pipelines to translate raw environmental, social, and governance data into investor-grade compliance reports.",
      gradient: "linear-gradient(135deg, rgba(15, 89, 69, 0.05) 0%, rgba(5, 150, 105, 0.05) 100%)"
    },
    {
      year: "2024",
      title: "Industry Expansion",
      subtitle: "CBAM Advisory & EcoVadis Optimization",
      desc: "Launched export compliance programs to help Indian exporters manage EU CBAM carbon tariffs. Structured gap analyses and policy updates to help manufacturing clients secure EcoVadis Gold medals.",
      gradient: "linear-gradient(135deg, rgba(198, 241, 157, 0.05) 0%, rgba(5, 150, 105, 0.05) 100%)"
    },
    {
      year: "2026",
      title: "Future Vision",
      subtitle: "Global Supply Chain Net-Zero Strategy",
      desc: "Empowering businesses to meet Paris Agreement targets and join the UN Race to Zero campaign. Transforming compliance data into a competitive advantage for international partnerships.",
      gradient: "linear-gradient(135deg, rgba(15, 89, 69, 0.08) 0%, rgba(198, 241, 157, 0.08) 100%)"
    }
  ];

  useGSAP(() => {
    // 1. Animate the timeline progress line height as you scroll
    gsap.fromTo(
      progressLineRef.current,
      { height: "0%" },
      {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 25%",
          end: "bottom 75%",
          scrub: 0.5
        }
      }
    );

    // 2. Animate milestone cards and timeline nodes individually on scroll
    const cards = timelineRef.current?.querySelectorAll(".milestone-card-wrap");
    if (cards) {
      cards.forEach((card) => {
        const cardElement = card.querySelector(".milestone-card");
        const nodeElement = card.querySelector(".timeline-node-dot");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        });

        tl.fromTo(
          cardElement,
          { opacity: 0, y: 50, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" }
        ).fromTo(
          nodeElement,
          { scale: 0, backgroundColor: "#ffffff", boxShadow: "none" },
          { scale: 1, backgroundColor: "#c6f19d", boxShadow: "0 0 15px #10b981", duration: 0.4, ease: "back.out(1.8)" },
          "-=0.6"
        );
      });
    }

    // 3. Animate left sticky content fade in
    gsap.fromTo(
      leftColRef.current?.children || [],
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%"
        }
      }
    );

    // 4. Subtle background drifting leaf animation
    const particles = containerRef.current?.querySelectorAll(".bg-leaf-particle");
    if (particles) {
      particles.forEach((particle) => {
        gsap.to(particle, {
          y: "random(-40, 40)",
          x: "random(-20, 20)",
          rotation: "random(-90, 90)",
          duration: "random(4, 7)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      });
    }
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      style={{
        padding: "120px 0",
        background: "linear-gradient(180deg, #ffffff 0%, var(--color-light-bg) 50%, #ffffff 100%)",
        overflow: "hidden",
        position: "relative"
      }}
    >
      {/* Background Soft Gradients */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "-5%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(198, 241, 157, 0.15) 0%, rgba(255, 255, 255, 0) 70%)",
          filter: "blur(30px)",
          pointerEvents: "none",
          zIndex: 1
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          right: "-5%",
          width: "450px",
          height: "450px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, rgba(255, 255, 255, 0) 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
          zIndex: 1
        }}
      />

      {/* Floating Leaf/Particle Shapes */}
      <div className="bg-leaf-particle" style={{ position: "absolute", top: "15%", left: "45%", width: "16px", height: "16px", opacity: 0.18, border: "2px solid var(--color-secondary)", borderRadius: "50% 0 50% 0", transform: "rotate(45deg)", zIndex: 1, pointerEvents: "none" }} />
      <div className="bg-leaf-particle" style={{ position: "absolute", top: "50%", left: "10%", width: "22px", height: "22px", opacity: 0.15, background: "var(--color-accent)", borderRadius: "50% 0 50% 0", transform: "rotate(15deg)", zIndex: 1, pointerEvents: "none" }} />
      <div className="bg-leaf-particle" style={{ position: "absolute", top: "75%", left: "40%", width: "18px", height: "18px", opacity: 0.2, background: "var(--color-mint)", borderRadius: "50% 0 50% 0", transform: "rotate(-30deg)", zIndex: 1, pointerEvents: "none" }} />
      <div className="bg-leaf-particle" style={{ position: "absolute", top: "35%", right: "8%", width: "20px", height: "20px", opacity: 0.18, border: "2.5px solid var(--color-accent)", borderRadius: "50% 0 50% 0", transform: "rotate(60deg)", zIndex: 1, pointerEvents: "none" }} />

      <div className="container" style={{ position: "relative", zIndex: 3 }}>
        <div className="story-layout-grid">
          
          {/* Left Sticky Side Column */}
          <div ref={leftColRef} className="story-left-col">
            <span
              style={{
                fontSize: "12px",
                fontWeight: 750,
                color: "var(--color-secondary)",
                textTransform: "uppercase",
                letterSpacing: "2.5px",
                display: "inline-block",
                marginBottom: "12px",
                background: "rgba(15, 89, 69, 0.06)",
                padding: "6px 14px",
                borderRadius: "9999px"
              }}
            >
              Our Story
            </span>

            <h2
              style={{
                fontSize: "clamp(30px, 4.5vw, 44px)",
                color: "var(--color-primary)",
                fontFamily: "'Outfit', sans-serif",
                lineHeight: 1.2,
                fontWeight: 800,
                letterSpacing: "-0.5px",
                margin: "0 0 20px"
              }}
            >
              Navigating Regulatory Pressure. <br />
              Unlocking Sustainable Growth.
            </h2>

            <div
              style={{
                fontSize: "16px",
                lineHeight: 1.65,
                color: "var(--color-muted-text)",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                margin: "0 0 32px",
                fontWeight: 500
              }}
            >
              <p>
                From our origins as local environmental advisors, Green Minds India has grown into a trusted ESG consulting partner. We bridge the gap between compliance regulations and enterprise growth, converting policy overheads into market differentiators.
              </p>
              <p>
                Whether helping casting manufacturing foundries optimize their sustainability scorecards or representing chemical exporters under global carbon tariffs, our journey is defined by data accuracy, scientific rigour, and real outcomes.
              </p>
            </div>

            <div>
              <Link
                href="/contact"
                className="btn btn-primary"
                style={{
                  background: "var(--color-secondary)",
                  color: "#ffffff",
                  padding: "14px 36px",
                  fontSize: "15px",
                  fontWeight: 700,
                  borderRadius: "9999px",
                  boxShadow: "var(--shadow-md)"
                }}
              >
                Partner With Us
              </Link>
            </div>
          </div>

          {/* Right Timeline Column */}
          <div ref={timelineRef} className="story-right-col" style={{ position: "relative" }}>
            
            {/* Vertical timeline connector lines */}
            <div
              style={{
                position: "absolute",
                left: "24px",
                top: "40px",
                bottom: "40px",
                width: "4px",
                background: "rgba(15, 89, 69, 0.08)",
                borderRadius: "2px",
                zIndex: 1
              }}
            />
            <div
              ref={progressLineRef}
              style={{
                position: "absolute",
                left: "24px",
                top: "40px",
                width: "4px",
                background: "linear-gradient(to bottom, var(--color-secondary), var(--color-accent), var(--color-mint))",
                boxShadow: "0 0 8px rgba(16, 185, 129, 0.3)",
                borderRadius: "2px",
                zIndex: 2,
                transformOrigin: "top center",
                height: "0%"
              }}
            />

            {/* Milestones cards wrapper */}
            <div style={{ display: "flex", flexDirection: "column", gap: "60px", zIndex: 3, position: "relative" }}>
              {milestones.map((ms, idx) => (
                <div
                  key={idx}
                  className="milestone-card-wrap"
                  style={{
                    position: "relative",
                    paddingLeft: "60px",
                    display: "flex",
                    flexDirection: "column"
                  }}
                >
                  {/* Glowing timeline node dot */}
                  <div
                    className="timeline-node-dot"
                    style={{
                      position: "absolute",
                      left: "14px",
                      top: "28px",
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      border: "4px solid #ffffff",
                      background: "#e8efe9",
                      zIndex: 10,
                      transform: "scale(0.8)",
                      boxShadow: "0 2px 4px rgba(15,33,18,0.1)"
                    }}
                  />

                  {/* Glassmorphic Card content */}
                  <div
                    className="milestone-card"
                    style={{
                      background: "rgba(255, 255, 255, 0.7)",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      border: "1px solid rgba(167, 232, 182, 0.4)",
                      borderRadius: "20px",
                      padding: "32px",
                      boxShadow: "0 10px 30px rgba(15, 33, 18, 0.03)",
                      backgroundImage: ms.gradient,
                      opacity: 0,
                      transform: "translateY(40px)"
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Outfit', sans-serif",
                        fontSize: "14px",
                        fontWeight: 800,
                        color: "var(--color-secondary)",
                        letterSpacing: "1px",
                        display: "block",
                        marginBottom: "4px"
                      }}
                    >
                      {ms.year}
                    </span>
                    <h3
                      style={{
                        fontSize: "20px",
                        fontWeight: 800,
                        color: "var(--color-primary)",
                        fontFamily: "'Outfit', sans-serif",
                        margin: "0 0 2px"
                      }}
                    >
                      {ms.title}
                    </h3>
                    <h4
                      style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "var(--color-accent)",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        margin: "0 0 12px"
                      }}
                    >
                      {ms.subtitle}
                    </h4>
                    <p
                      style={{
                        fontSize: "14px",
                        lineHeight: 1.5,
                        color: "var(--color-muted-text)",
                        margin: 0
                      }}
                    >
                      {ms.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>

      <style jsx global>{`
        .story-layout-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 60px;
          align-items: start;
        }
        .story-left-col {
          display: flex;
          flex-direction: column;
        }
        .milestone-card {
          transition: transform 250ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 250ms cubic-bezier(0.23, 1, 0.32, 1), border-color 250ms cubic-bezier(0.23, 1, 0.32, 1) !important;
        }
        @media (hover: hover) and (pointer: fine) {
          .milestone-card:hover {
            transform: translateY(-4px) !important;
            box-shadow: var(--shadow-lg) !important;
            border-color: rgba(16, 185, 129, 0.4) !important;
          }
        }
        @media (min-width: 992px) {
          .story-layout-grid {
            grid-template-columns: 0.9fr 1.1fr;
            gap: 80px;
          }
          .story-left-col {
            position: sticky;
            top: 130px;
          }
        }
      `}</style>
    </section>
  );
}
