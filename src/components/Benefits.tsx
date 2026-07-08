"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { CheckCircle, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Benefits() {
  const containerRef = useRef<HTMLDivElement>(null);

  const certifications = [
    {
      title: "EcoVadis Rating",
      image: "/images/cert-ecovadis.png",
      desc: "Platinum Sustainability rating. Validates business alignment with international corporate social responsibility (CSR) standards.",
    },
    {
      title: "BRSR Reporting",
      image: "/images/cert-brsr.png",
      desc: "Comprehensive Business Responsibility & Sustainability Reporting framework as mandated by market regulators.",
    },
    {
      title: "GPCB Compliance",
      image: "/images/cert-gpcb.png",
      desc: "Clearances and audits aligned with pollution control guidelines, ensuring full operational regulatory compliance.",
    },
    {
      title: "ISO Certification",
      image: "/images/cert-iso.png",
      desc: "ISO 14064 greenhouse gas audits and validation, confirming precision carbon accounting.",
    },
    {
      title: "ESG Risk Analysis",
      image: "/images/cert-nisa.png",
      desc: "Headlines risk mitigation and green finance compatibility. Certified ESG risk analysis credentials.",
    },
    {
      title: "ESG Institute",
      image: "/images/cert-esg.png",
      desc: "Rigorous standards implementation from global ESG frameworks for enterprise accountability.",
    },
  ];

  const benefitsList = [
    "Compliance with National & International Environmental Guidelines",
    "Identify Emission Hotspots & Leverage Energy Efficiency Savings",
    "Strengthen Brand Trust & Enhance Investor Relations (ESG Ratings)",
    "Mitigate Carbon Tax Risks & Seamlessly Handle CBAM Documentation",
  ];

  useGSAP(() => {
    // 1. Stagger Section Main Title headers
    gsap.fromTo(
      [".benefits-tagline", ".benefits-title", ".benefits-desc"],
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

    // 2. Animate left image entrance
    const leftCol = containerRef.current?.querySelector(".benefits-image-wrap");
    if (leftCol) {
      gsap.fromTo(
        leftCol,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".benefits-layout",
            start: "top 75%"
          }
        }
      );
    }

    // 3. Stagger list items on the right side
    const listItems = containerRef.current?.querySelectorAll(".benefits-list-item");
    if (listItems && listItems.length > 0) {
      gsap.fromTo(
        listItems,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".benefits-layout",
            start: "top 75%"
          }
        }
      );
    }

    // 4. Stagger Accreditations certification grid
    const certHeader = containerRef.current?.querySelector(".cert-grid-header");
    const certCards = containerRef.current?.querySelectorAll(".cert-card");

    if (certHeader) {
      gsap.fromTo(
        certHeader,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#accreditations",
            start: "top 80%"
          }
        }
      );
    }

    if (certCards && certCards.length > 0) {
      gsap.fromTo(
        certCards,
        { opacity: 0, y: 35, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1.0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".certs-grid",
            start: "top 80%"
          }
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section
      id="benefits"
      ref={containerRef}
      className="section"
      style={{
        background: "#ffffff",
        borderTop: "1px solid var(--color-border)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "var(--space-2xl)", maxWidth: "800px", margin: "0 auto var(--space-2xl)" }}>
          <span
            className="benefits-tagline"
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--color-secondary)",
              textTransform: "uppercase",
              letterSpacing: "1px",
              display: "block",
              marginBottom: "8px",
            }}
          >
            Accreditations & Benefits
          </span>
          <h2
            className="benefits-title"
            style={{
              fontSize: "clamp(26px, 4vw, 38px)",
              color: "var(--color-primary)",
              marginBottom: "16px",
            }}
          >
            Why Account For Your Carbon Footprint?
          </h2>
          <p className="benefits-desc" style={{ color: "var(--color-muted-text)", fontSize: "16px", lineHeight: 1.6 }}>
            Accurate calculations are more than just ethical mandates; they are vital compliance tools that identify resource efficiencies, satisfy environmental regulations, and attract ESG capital.
          </p>
        </div>

        {/* Core Benefits Rows */}
        <div className="benefits-layout" style={{ marginBottom: "var(--space-3xl)" }}>
          {/* Visual Left */}
          <div
            className="benefits-image-wrap"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >
            <Image
              src="/images/hands-globe.png"
              alt="Globe in hands"
              width={1430}
              height={952}
              style={{
                objectFit: "cover",
                borderRadius: "20px",
                width: "100%",
                height: "auto",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "linear-gradient(to top, rgba(6,78,59,0.4) 0%, transparent 60%)",
              }}
            />
          </div>

          {/* List Right */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "var(--space-lg)" }}>
            <h3 className="benefits-list-item" style={{ fontSize: "24px", color: "var(--color-primary)" }}>
              Tangible Value For Your Organization
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
              {benefitsList.map((benefit, index) => (
                <li
                  key={index}
                  className="benefits-list-item"
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    fontSize: "15px",
                    lineHeight: 1.5,
                    color: "var(--color-foreground)",
                  }}
                >
                  <span style={{ color: "var(--color-secondary)", marginTop: "2px" }}>
                    <CheckCircle size={20} />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Accreditations Grid */}
        <div id="accreditations" style={{ paddingTop: "40px" }}>
          <div className="cert-grid-header" style={{ textAlign: "center", marginBottom: "var(--space-xl)" }}>
            <h3 style={{ fontSize: "22px", color: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              <ShieldCheck size={24} style={{ color: "var(--color-secondary)" }} />
              Certified Compliance Standards
            </h3>
          </div>

          <div className="certs-grid">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="card cert-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  padding: "var(--space-xl) var(--space-md)",
                  borderWidth: "1px",
                  boxSizing: "border-box"
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "160px",
                    marginBottom: "var(--space-md)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{
                      objectFit: "contain",
                    }}
                  />
                </div>
                <h4 style={{ fontSize: "18px", color: "var(--color-primary)", marginBottom: "8px" }}>
                  {cert.title}
                </h4>
                <p style={{ fontSize: "13px", lineHeight: 1.5, color: "var(--color-muted-text)" }}>
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .benefits-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-2xl);
        }
        .certs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: var(--space-lg);
        }
        .cert-card {
          transition: transform 250ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 250ms cubic-bezier(0.23, 1, 0.32, 1), border-color 250ms cubic-bezier(0.23, 1, 0.32, 1) !important;
        }
        @media (hover: hover) and (pointer: fine) {
          .cert-card:hover {
            transform: translateY(-5px) !important;
            box-shadow: var(--shadow-lg) !important;
            border-color: var(--color-secondary) !important;
          }
        }
        .cert-card:active {
          transform: scale(0.97) !important;
        }
        @media (min-width: 769px) {
          .benefits-layout {
            grid-template-columns: 1fr 1fr;
            gap: var(--space-3xl);
          }
          .certs-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
