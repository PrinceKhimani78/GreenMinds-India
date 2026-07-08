"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardContentRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const testimonials = [
    {
      role: "QC Manager",
      company: "Forging Company, Rajkot",
      text: "GreenMinds India carried out an detailed Carbon Footprint Assessment for our facility. The quality of analysis, attention to detail, and clarity in reporting exceeded our expectations. Their expert guidance on CBAM readiness and emission reduction strategies has added real value to our sustainability journey. We highly recommend their services."
    },
    {
      role: "EHS Lead",
      company: "Chemical Exporters, Ankleshwar",
      text: "Securing GPCB clearances used to take us months. GreenMinds India audit-ready documentation and deep regulatory knowledge helped us clear our environmental consent checklists in record time. Excellent service!"
    },
    {
      role: "Sustainability Director",
      company: "Manufacturing Corp, Vadodara",
      text: "We leveraged GreenMinds' EcoVadis rating framework support to transition our corporate ESG rating to Gold status. Their technical guidance on Scope 3 carbon footprints was exceptional."
    },
    {
      role: "Managing Director",
      company: "Textiles Ltd, Ahmedabad",
      text: "Excellent BRSR compliance mapping. They walked our board members through every requirement and delivered verified dashboards that satisfied our foreign investors' environmental criteria."
    }
  ];

  // --- New state for autoplay, progress loader, and hover pausing ---
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const progressAnimationRef = useRef<gsap.core.Tween | null>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const isFirstMount = useRef<boolean>(true);

  // 1. Next slide logic
  const nextSlide = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  // 2. Autoplay timer utilizing GSAP for pause/play functionality
  useEffect(() => {
    if (progressLineRef.current) {
      if (progressAnimationRef.current) {
        progressAnimationRef.current.kill();
      }

      gsap.set(progressLineRef.current, { width: "0%" });

      progressAnimationRef.current = gsap.to(progressLineRef.current, {
        width: "100%",
        duration: 6.0,
        ease: "none",
        onComplete: () => {
          nextSlide();
        }
      });

      if (isHovered) {
        progressAnimationRef.current.pause();
      }
    }

    return () => {
      if (progressAnimationRef.current) {
        progressAnimationRef.current.kill();
      }
    };
  }, [activeIdx]);

  // Pause on hover, resume on leave
  useEffect(() => {
    if (progressAnimationRef.current) {
      if (isHovered) {
        progressAnimationRef.current.pause();
      } else {
        progressAnimationRef.current.play();
      }
    }
  }, [isHovered]);

  // 3. Staggered slide transition on testimonial card shifts
  useEffect(() => {
    if (cardContentRef.current) {
      // Main bubble entrance transition
      gsap.fromTo(
        cardContentRef.current,
        { scale: 0.97, y: 10 },
        { scale: 1.0, y: 0, duration: 0.45, ease: "power2.out" }
      );
    }

    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    // Stagger slide elements inside card from off-screen right (X: 24px)
    gsap.fromTo(
      [".testimony-profile", ".testimony-text"],
      { opacity: 0, x: 24 },
      { opacity: 1, x: 0, duration: 0.55, stagger: 0.12, ease: "power3.out" }
    );
  }, [activeIdx]);

  // 4. Magnetic button hover pulling logic
  const handleButtonMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(el, {
      x: x * 0.35,
      y: y * 0.35,
      scale: 1.04,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const handleButtonMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    gsap.to(el, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: "elastic.out(1.1, 0.45)"
    });
  };

  // 5. Magnetic dots hover logic
  const handleDotMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(el, {
      x: x * 0.45,
      y: y * 0.45,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const handleDotMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.4,
      ease: "power2.out"
    });
  };

  useGSAP(() => {
    // 1. Stagger left-column contents
    gsap.fromTo(
      [".test-tagline", ".test-title", ".test-desc", ".test-btn-wrap"],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        }
      }
    );

    // 2. Animate right-column testimony block
    gsap.fromTo(
      [".testimony-card-container", ".test-dots-nav"],
      { opacity: 0, y: 40, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".testimonials-grid",
          start: "top 75%",
        }
      }
    );
  }, { scope: containerRef });

  const clientLogos = Array.from({ length: 41 }, (_, i) => i + 1);

  return (
    <section
      id="testimonials"
      ref={containerRef}
      style={{
        padding: "100px 0 0 0",
        background: "#ffffff",
        overflow: "hidden",
        position: "relative"
      }}
    >
      <div className="container" style={{ marginBottom: "80px" }}>
        <div className="testimonials-grid">
          {/* Left Column: Heading, description, and View More button */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
            <span
              className="test-tagline"
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#0084a9", // Custom testimonial blue
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                display: "block"
              }}
            >
              Client Testimonials
            </span>

            <h2
              className="test-title"
              style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                color: "var(--color-primary)",
                fontFamily: "'Outfit', sans-serif",
                lineHeight: 1.2,
                fontWeight: 800,
                letterSpacing: "-0.5px"
              }}
            >
              Hear From <br />
              Our Clients
            </h2>

            <p
              className="test-desc"
              style={{
                fontSize: "16px",
                lineHeight: 1.6,
                color: "var(--color-muted-text)",
                margin: 0
              }}
            >
              Clients trust GreenMinds India for simplifying sustainability processes, ensuring smooth compliance, and helping them integrate responsible practices into their day-to-day operations.
            </p>

            <div className="test-btn-wrap" style={{ marginTop: "12px" }}>
              <a
                href="#contact"
                ref={buttonRef}
                onMouseMove={handleButtonMouseMove}
                onMouseLeave={handleButtonMouseLeave}
                style={{
                  background: "#00a2c7", // Blue CTA button
                  color: "#ffffff",
                  padding: "14px 32px",
                  fontSize: "15px",
                  fontWeight: 700,
                  borderRadius: "9999px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "0 8px 20px rgba(0, 162, 199, 0.2)",
                  transition: "background-color 200ms ease, box-shadow 200ms ease, color 200ms ease"
                }}
                className="btn"
              >
                View More
                <span>»»</span>
              </a>
            </div>
          </div>

          {/* Right Column: Testimony Speech Bubble Card & Slider Dots */}
          <div style={{ display: "flex", flexDirection: "column", gap: "28px", justifyContent: "center", alignItems: "center" }}>
            {/* Testimony Card */}
            <div
              className="testimony-card-container"
              style={{ position: "relative", width: "100%", maxWidth: "560px" }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div
                ref={cardContentRef}
                style={{
                  background: "#e6f4f8", // Testimonial speech bubble blue-teal
                  borderRadius: "32px",
                  padding: "40px",
                  boxShadow: "0 10px 30px rgba(0, 132, 169, 0.04)",
                  border: "1px solid rgba(0, 132, 169, 0.1)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                  position: "relative",
                  boxSizing: "border-box",
                  overflow: "hidden"
                }}
              >
                {/* Leaf pointer tail shape decoration */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "-16px",
                    left: "60px",
                    width: "32px",
                    height: "32px",
                    background: "#e6f4f8",
                    borderRight: "1px solid rgba(0, 132, 169, 0.1)",
                    borderBottom: "1px solid rgba(0, 132, 169, 0.1)",
                    transform: "rotate(45deg)",
                    zIndex: 1
                  }}
                />

                {/* Profile info: avatar, role, company */}
                <div className="testimony-profile" style={{ display: "flex", alignItems: "center", gap: "16px", zIndex: 2 }}>
                  {/* Circle avatar placeholder */}
                  <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#ffffff", border: "2px solid rgba(0, 132, 169, 0.15)" }} />
                  <div>
                    <h4 style={{ fontSize: "16px", fontWeight: 700, color: "#005a76", margin: "0 0 2px 0" }}>
                      {testimonials[activeIdx].role}
                    </h4>
                    <p style={{ fontSize: "14px", fontWeight: 600, color: "rgba(0, 90, 118, 0.65)", margin: 0 }}>
                      {testimonials[activeIdx].company}
                    </p>
                  </div>
                </div>

                {/* Feedback text body */}
                <p
                  className="testimony-text"
                  style={{
                    fontSize: "15px",
                    lineHeight: 1.6,
                    color: "#00475c", // Deep blue-green text
                    margin: 0,
                    fontWeight: 500,
                    zIndex: 2
                  }}
                >
                  {testimonials[activeIdx].text}
                </p>

                {/* Progress bar line running along the bottom */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    height: "4px",
                    background: "rgba(0, 162, 199, 0.1)",
                    width: "100%",
                    zIndex: 3
                  }}
                >
                  <div
                    ref={progressLineRef}
                    style={{
                      height: "100%",
                      width: "0%",
                      background: "linear-gradient(90deg, #0084a9, #00a2c7)",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Slider Dots Navigator */}
            <div className="test-dots-nav" style={{ display: "flex", alignItems: "center", gap: "8px", position: "relative", zIndex: 3 }}>
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIdx(idx)}
                  onMouseMove={handleDotMouseMove}
                  onMouseLeave={handleDotMouseLeave}
                  style={{
                    width: activeIdx === idx ? "12px" : "8px",
                    height: activeIdx === idx ? "12px" : "8px",
                    borderRadius: "50%",
                    border: "none",
                    background: activeIdx === idx ? "#00a2c7" : "rgba(0, 162, 199, 0.25)",
                    cursor: "pointer",
                    transition: "width 200ms cubic-bezier(0.23, 1, 0.32, 1), height 200ms cubic-bezier(0.23, 1, 0.32, 1), background-color 200ms ease",
                    boxSizing: "border-box"
                  }}
                  title={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Repeating Scrolling Logo Marquee Ribbon (White background for seamless JPEG blending) */}
      <div
        className="logo-marquee-ribbon"
        style={{
          background: "#ffffff",
          padding: "32px 0",
          overflow: "hidden",
          width: "100%",
          display: "flex",
          position: "relative",
          borderTop: "1px solid rgba(15, 89, 69, 0.06)",
          borderBottom: "1px solid rgba(15, 89, 69, 0.06)"
        }}
      >
        <div className="marquee-content" style={{ display: "flex", gap: "60px", alignItems: "center", flexShrink: 0 }}>
          {clientLogos.map((num) => (
            <div
              key={num}
              style={{
                width: "130px",
                height: "55px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0
              }}
              className="client-logo-wrapper"
            >
              <img
                src={`/images/clients/logo-${num}.jpeg`}
                alt={`Client ${num}`}
                style={{
                  maxHeight: "100%",
                  maxWidth: "100%",
                  objectFit: "contain",
                  opacity: 0.95
                }}
                className="client-logo-img"
              />
            </div>
          ))}
        </div>
        <div className="marquee-content" aria-hidden="true" style={{ display: "flex", gap: "60px", alignItems: "center", flexShrink: 0 }}>
          {clientLogos.map((num) => (
            <div
              key={`dup-${num}`}
              style={{
                width: "130px",
                height: "55px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0
              }}
              className="client-logo-wrapper"
            >
              <img
                src={`/images/clients/logo-${num}.jpeg`}
                alt={`Client ${num}`}
                style={{
                  maxHeight: "100%",
                  maxWidth: "100%",
                  objectFit: "contain",
                  opacity: 0.95
                }}
                className="client-logo-img"
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .testimonials-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 60px;
        }
        @media (min-width: 992px) {
          .testimonials-grid {
            grid-template-columns: 0.95fr 1.05fr;
            gap: 70px;
          }
        }
        
        /* CSS Infinite Marquee scrolling animation */
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .logo-marquee-ribbon {
          display: flex;
          overflow: hidden;
          white-space: nowrap;
        }
        .logo-marquee-ribbon .marquee-content {
          animation: marquee 60s linear infinite;
        }
        .client-logo-img {
          transition: all 400ms cubic-bezier(0.25, 0.8, 0.25, 1) !important;
          border-radius: 4px;
        }
        .client-logo-img:hover {
          opacity: 1 !important;
          transform: translateY(-6px) scale(1.15) !important;
          filter: drop-shadow(0 12px 20px rgba(0, 0, 0, 0.08)) !important;
        }

        .testimony-card-container {
          transition: transform 250ms cubic-bezier(0.23, 1, 0.32, 1) !important;
        }
        @media (hover: hover) and (pointer: fine) {
          .testimony-card-container:hover {
            transform: translateY(-4px) !important;
          }
        }
        .testimony-card-container:active {
          transform: scale(0.99) !important;
        }
      `}</style>
    </section>
  );
}
