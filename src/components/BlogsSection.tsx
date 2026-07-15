"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function BlogsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselRowRef = useRef<HTMLDivElement>(null);
  const [currentIdx, setCurrentIdx] = useState<number>(1); // Active central card defaults to index 1

  const blogs = [
    {
      id: 1,
      slug: "scope-3-emissions-indian-industry",
      title: "Understanding Scope 3 Emissions in Indian Industry",
      tags: ["Carbon Accounting", "Scope 3"],
      desc: "An in-depth look at value chain greenhouse gas footprints. Learn how to map downstream logistics and supplier activities to comply with emerging environmental guidelines."
    },
    {
      id: 2,
      slug: "cbam-readiness-checklist-exporters",
      title: "CBAM Readiness Checklist for Exporters",
      tags: ["CBAM", "Export Policy"],
      desc: "Key checkpoints for manufacturers supplying carbon-intensive goods to the EU. Avoid carbon boundary border adjustment tax penalties by tracking compliance audit files."
    },
    {
      id: 3,
      slug: "gpcb-clearances-operating-consents",
      title: "GPCB Clearances: A Guide to Operating Consents",
      tags: ["Compliance", "GPCB Consents"],
      desc: "Step-by-step assistance for securing Consent to Establish (CTE) and Consent to Operate (CTO). Speed up board approvals with precise operational metrics checklists."
    },
    {
      id: 4,
      slug: "ecovadis-rating-score-improvements",
      title: "EcoVadis Rating: Actionable Score Improvements",
      tags: ["EcoVadis", "ESG Ratings"],
      desc: "Practical strategies to boost environmental compliance scores. Identify gaps in documentation policies to progress toward Gold or Platinum accreditations."
    }
  ];

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % blogs.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + blogs.length) % blogs.length);
  };

  // Animate cards transitions when currentIdx shifts
  useEffect(() => {
    const cards = carouselRowRef.current?.querySelectorAll(".blog-card");
    if (cards && cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }
      );
    }
  }, [currentIdx]);

  useGSAP(() => {
    // 1. Stagger header and nav buttons entry
    gsap.fromTo(
      [".blogs-tagline", ".blogs-title", ".blogs-desc", ".blogs-nav-buttons"],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%"
        }
      }
    );

    // 2. Stagger blog cards on scroll entry
    const cards = carouselRowRef.current?.querySelectorAll(".blog-card");
    if (cards && cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 35, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1.0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".blogs-carousel-row",
            start: "top 80%"
          }
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section
      id="blogs"
      ref={containerRef}
      style={{
        padding: "100px 0",
        background: "#fafafa",
        overflow: "hidden",
        position: "relative",
        borderBottom: "1px solid rgba(167, 232, 182, 0.3)"
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "60px", position: "relative" }}>
          <span
            className="blogs-tagline"
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "#cf7f35", // Orange category tag
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              display: "block",
              marginBottom: "8px"
            }}
          >
            Our Blogs
          </span>
          <h2
            className="blogs-title"
            style={{
              fontSize: "clamp(28px, 4vw, 42px)",
              color: "var(--color-primary)",
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 800,
              marginBottom: "16px",
              letterSpacing: "-0.5px"
            }}
          >
            Honest Reviews and Insights
          </h2>
          <p
            className="blogs-desc"
            style={{
              fontSize: "16px",
              lineHeight: 1.6,
              color: "var(--color-muted-text)",
              maxWidth: "760px",
              margin: "0 auto"
            }}
          >
            Stay updated with environmental policies, compliance requirements, and carbon accounting workflows. We cover global standards, Indian regulations, and direct industry impact guides.
          </p>

          {/* Navigation Slider Buttons */}
          <div className="blogs-nav-buttons">
            <button
              onClick={handlePrev}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                border: "2px solid #cf7f35",
                background: "transparent",
                color: "#cf7f35",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 200ms cubic-bezier(0.23, 1, 0.32, 1)",
                boxSizing: "border-box"
              }}
              className="nav-btn"
              title="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                border: "2px solid #cf7f35",
                background: "transparent",
                color: "#cf7f35",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 200ms cubic-bezier(0.23, 1, 0.32, 1)",
                boxSizing: "border-box"
              }}
              className="nav-btn"
              title="Next"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Slider row */}
        <div
          ref={carouselRowRef}
          className="blogs-carousel-row"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "28px",
            padding: "20px 0"
          }}
        >
          {[-1, 0, 1].map((offset) => {
            const index = (currentIdx + offset + blogs.length) % blogs.length;
            const blog = blogs[index];
            const isCenter = offset === 0;

            return (
              <Link
                href={`/blog/${blog.slug}`}
                key={blog.id}
                style={{
                  width: "100%",
                  maxWidth: "380px",
                  background: "#ffffff",
                  borderRadius: "24px",
                  border: isCenter ? "1px solid rgba(207, 127, 53, 0.4)" : "1px solid rgba(74, 93, 76, 0.15)",
                  boxShadow: isCenter ? "0 15px 35px rgba(207, 127, 53, 0.08)" : "0 6px 20px rgba(0,0,0,0.02)",
                  padding: "24px",
                  display: offset === 0 ? "flex" : "none", // Center only on mobile, flex row on desktop via global css
                  flexDirection: "column",
                  gap: "18px",
                  cursor: "pointer",
                  boxSizing: "border-box",
                  transform: isCenter ? "scale(1)" : "scale(0.88)",
                  opacity: isCenter ? 1 : 0.45,
                  transition: "transform 350ms cubic-bezier(0.23, 1, 0.32, 1), opacity 350ms ease",
                  textDecoration: "none"
                }}
                className={`blog-card ${isCenter ? "center-card" : ""}`}
              >
                {/* Grey rounded header/image container */}
                <div
                  style={{
                    height: "170px",
                    width: "100%",
                    borderRadius: "16px",
                    background: "#e5e7eb",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#9ca3af"
                  }}
                >
                  {/* Leaf icon decoration placeholder */}
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2C6.5 2 2 6.5 2 12c0 3 .5 4 2 6s4 2 6 2c5.5 0 10-4.5 10-10 0-5.5-4.5-10-10-10z" />
                    <path d="M12 22V12" />
                    <path d="M12 12c2-2 4-2 6 0" />
                  </svg>
                </div>

                {/* Blog title */}
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "var(--color-primary)",
                    fontFamily: "'Outfit', sans-serif",
                    lineHeight: 1.45,
                    margin: 0
                  }}
                >
                  {blog.title}
                </h3>

                {/* Badges */}
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {blog.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "var(--color-muted-text)",
                        background: "#f3f4f6",
                        border: "1px solid rgba(74, 93, 76, 0.12)",
                        padding: "4px 10px",
                        borderRadius: "9999px"
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Description text */}
                <p
                  style={{
                    fontSize: "13px",
                    lineHeight: 1.5,
                    color: "var(--color-muted-text)",
                    margin: 0
                  }}
                >
                  {blog.desc}
                </p>
              </Link>
            );
          })}
        </div>
      </div>

      <style jsx global>{`
        .blogs-nav-buttons {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-top: 24px;
        }
        @media (min-width: 769px) {
          .blog-card {
            display: flex !important;
          }
          .blogs-nav-buttons {
            position: absolute;
            top: 55%;
            left: 0;
            right: 0;
            display: flex;
            justify-content: space-between;
            pointer-events: none;
            transform: translateY(-50%);
            padding: 0 20px;
          }
          .blogs-nav-buttons button {
            pointer-events: auto;
          }
        }
        .nav-btn {
          transition: all 250ms cubic-bezier(0.23, 1, 0.32, 1) !important;
        }
        .nav-btn:hover {
          background: #cf7f35 !important;
          color: #ffffff !important;
          box-shadow: 0 4px 15px rgba(207, 127, 53, 0.25);
          transform: translateY(-2px);
        }
        .nav-btn:active {
          transform: translateY(0) scale(0.95);
        }
        .blog-card {
          transition: transform 250ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 250ms cubic-bezier(0.23, 1, 0.32, 1), border-color 250ms cubic-bezier(0.23, 1, 0.32, 1) !important;
        }
        @media (hover: hover) and (pointer: fine) {
          .blog-card:hover {
            transform: translateY(-4px) ${"scale(1)"} !important;
            box-shadow: 0 12px 30px rgba(74, 93, 76, 0.1) !important;
            border-color: rgba(74, 93, 76, 0.3) !important;
          }
          .blog-card.center-card:hover {
            transform: translateY(-6px) ${"scale(1.02)"} !important;
            box-shadow: 0 18px 40px rgba(207, 127, 53, 0.12) !important;
            border-color: rgba(207, 127, 53, 0.6) !important;
          }
        }
        .blog-card:active {
          transform: scale(0.97) !important;
        }
      `}</style>
    </section>
  );
}
