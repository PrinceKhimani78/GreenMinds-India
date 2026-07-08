"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ClipboardList, AlertCircle, TrendingUp, Layers, CheckSquare, ZoomIn } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const steps = [
    {
      title: "ESG & BRSR Reporting",
      subtitle: "For listed & mid-sized companies",
      icon: <ClipboardList size={24} />,
      desc: "Prepare regulatory-compliant Business Responsibility and Sustainability Reports (BRSR) and ESG disclosures as mandated by regulatory authorities. We coordinate metrics collection across environment, social, and governance aspects.",
      accent: "#064e3b"
    },
    {
      title: "CBAM Readiness",
      subtitle: "For Indian exporters to EU",
      icon: <AlertCircle size={24} />,
      desc: "Align operations with the EU's Carbon Border Adjustment Mechanism (CBAM). Calculate embedded emissions, establish audit trails, and prepare CBAM declarations to protect export margins.",
      accent: "#d97706"
    },
    {
      title: "Scope 1, 2, & 3 Calculation",
      subtitle: "Complete carbon footprint assessment",
      icon: <TrendingUp size={24} />,
      desc: "Audit direct greenhouse gas emissions (Scope 1), indirect emissions from purchased electricity/heating (Scope 2), and value chain emissions (Scope 3) including suppliers, logistics, and product lifecycle.",
      accent: "#047857"
    },
    {
      title: "EcoVadis Score Improvement",
      subtitle: "Assessment support & benchmarking",
      icon: <Layers size={24} />,
      desc: "Unlock corporate sustainability rating improvements. We analyze current scores, highlight gaps in policies or actions, and prepare robust documentation to elevate your EcoVadis rating to Gold or Platinum.",
      accent: "#0284c7"
    },
    {
      title: "GPCB Compliance",
      subtitle: "Consents, audits & documentation",
      icon: <CheckSquare size={24} />,
      desc: "Navigate local regulatory compliance with the Gujarat Pollution Control Board. Streamline applications for Consent to Establish (CTE), Consent to Operate (CTO), and environmental statement filings.",
      accent: "#7c3aed"
    }
  ];

  // Animate the active details card when activeStep changes
  useEffect(() => {
    if (detailRef.current) {
      gsap.fromTo(
        detailRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
      );
    }
  }, [activeStep]);

  useGSAP(() => {
    // 1. Stagger header texts
    gsap.fromTo(
      [".process-tagline", ".process-title", ".process-desc"],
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

    // 2. Stagger left-hand process buttons
    const stepBtns = containerRef.current?.querySelectorAll(".step-btn");
    if (stepBtns && stepBtns.length > 0) {
      gsap.fromTo(
        stepBtns,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".process-layout",
            start: "top 75%",
          }
        }
      );
    }

    // 3. Slide in right-hand details and diagram preview card
    const rightCards = containerRef.current?.querySelectorAll(".process-right-card");
    if (rightCards && rightCards.length > 0) {
      gsap.fromTo(
        rightCards,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".process-layout",
            start: "top 75%",
          }
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section
      id="process"
      ref={containerRef}
      className="section"
      style={{
        background: "var(--color-muted)",
        paddingTop: "80px",
        paddingBottom: "80px"
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "var(--space-2xl)", maxWidth: "800px", margin: "0 auto var(--space-2xl)" }}>
          <span
            className="process-tagline"
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--color-secondary)",
              textTransform: "uppercase",
              letterSpacing: "1px",
              display: "block",
              marginBottom: "8px"
            }}
          >
            Workflow
          </span>
          <h2
            className="process-title"
            style={{
              fontSize: "clamp(26px, 4vw, 38px)",
              color: "var(--color-primary)",
              marginBottom: "16px"
            }}
          >
            Our 5-Step Carbon Management Process
          </h2>
          <p className="process-desc" style={{ color: "var(--color-muted-text)", fontSize: "16px", lineHeight: 1.6 }}>
            A structured, certified pathway to transition your business from baseline greenhouse gas auditing to final regulatory clearances and premier ESG ratings.
          </p>
        </div>

        {/* Layout */}
        <div className="process-layout">
          {/* Timeline Steps Left */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
            {steps.map((step, index) => {
              const isActive = index === activeStep;
              return (
                <button
                  key={step.title}
                  onClick={() => setActiveStep(index)}
                  className="step-btn"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "16px var(--space-lg)",
                    borderRadius: "16px",
                    background: isActive ? "#ffffff" : "rgba(255, 255, 255, 0.4)",
                    border: "1px solid",
                    borderColor: isActive ? "var(--color-border)" : "transparent",
                    textAlign: "left",
                    cursor: "pointer",
                    boxShadow: isActive ? "var(--shadow-md)" : "none",
                    transition: "transform 160ms var(--ease-out), background-color 200ms ease, border-color 200ms ease",
                    position: "relative",
                    overflow: "hidden",
                    boxSizing: "border-box"
                  }}
                >
                  {/* Left border highlight indicator */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: "6px",
                      background: step.accent,
                      opacity: isActive ? 1 : 0,
                      transition: "opacity 200ms ease"
                    }}
                  />

                  {/* Step Number/Icon */}
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: isActive ? step.accent : "var(--color-border)",
                      color: isActive ? "#ffffff" : "var(--color-primary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "background-color 200ms ease, color 200ms ease"
                    }}
                  >
                    {step.icon}
                  </div>

                  {/* Step Text */}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-muted-text)", textTransform: "uppercase", marginBottom: "2px" }}>
                      Step 0{index + 1}
                    </div>
                    <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-foreground)" }}>
                      {step.title}
                    </h3>
                    <p style={{ fontSize: "13px", color: "var(--color-muted-text)" }}>
                      {step.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Detail Display / Diagram Right */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-lg)" }}>
            {/* Step Detail Card */}
            <div
              className="card process-right-card"
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: "var(--space-xl)",
                background: "#ffffff"
              }}
            >
              <div ref={detailRef}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    background: `${steps[activeStep].accent}15`,
                    color: steps[activeStep].accent,
                    marginBottom: "var(--space-md)"
                  }}
                >
                  {steps[activeStep].icon}
                </div>
                <h3 style={{ fontSize: "24px", color: "var(--color-primary)", marginBottom: "var(--space-xs)" }}>
                  {steps[activeStep].title}
                </h3>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-secondary)", marginBottom: "var(--space-md)" }}>
                  {steps[activeStep].subtitle}
                </div>
                <p style={{ fontSize: "15px", lineHeight: 1.6, color: "var(--color-muted-text)", marginBottom: "var(--space-lg)" }}>
                  {steps[activeStep].desc}
                </p>
              </div>
            </div>

            {/* Diagram Preview Overlay */}
            <div
              className="card process-right-card"
              onClick={() => setIsZoomed(true)}
              style={{
                position: "relative",
                height: "180px",
                overflow: "hidden",
                cursor: "pointer",
                background: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px dashed var(--color-border)"
              }}
            >
              <Image
                src="/images/process-diagram-light.png"
                alt="Process Diagram Preview"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  objectFit: "contain",
                  opacity: 0.8,
                  transition: "transform 300ms ease, opacity 300ms ease"
                }}
                className="diagram-img"
              />
              <div
                style={{
                  position: "absolute",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 16px",
                  borderRadius: "9999px",
                  background: "rgba(6,78,59,0.9)",
                  color: "#ffffff",
                  fontSize: "13px",
                  fontWeight: 600,
                  boxShadow: "var(--shadow-md)"
                }}
              >
                <ZoomIn size={14} />
                Click to Zoom Diagram
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Diagram Lightbox */}
      {isZoomed && (
        <div
          onClick={() => setIsZoomed(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(6, 29, 21, 0.9)",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "var(--space-lg)",
            animation: "fadeIn 250ms ease forwards"
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "1000px",
              height: "80vh",
              background: "#ffffff",
              borderRadius: "24px",
              padding: "var(--space-md)",
              boxShadow: "var(--shadow-xl)",
              animation: "zoomIn 250ms cubic-bezier(0.23, 1, 0.32, 1) forwards",
              boxSizing: "border-box"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsZoomed(false)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                background: "var(--color-primary)",
                color: "#ffffff",
                border: "none",
                borderRadius: "50%",
                width: "36px",
                height: "36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                zIndex: 10,
                boxShadow: "var(--shadow-md)"
              }}
            >
              ✕
            </button>
            <div style={{ position: "relative", width: "100%", height: "100%" }}>
              <Image
                src="/images/process-diagram.png"
                alt="Process Diagram Full"
                fill
                style={{ objectFit: "contain" }}
              />
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .process-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-xl);
        }
        @media (min-width: 992px) {
          .process-layout {
            grid-template-columns: 0.95fr 1.05fr;
            gap: var(--space-2xl);
          }
        }
        .step-btn {
          transition: transform 250ms cubic-bezier(0.23, 1, 0.32, 1), background-color 250ms ease, border-color 250ms ease !important;
        }
        @media (hover: hover) and (pointer: fine) {
          .step-btn:hover {
            background: #ffffff !important;
            transform: translateY(-2px) !important;
            box-shadow: var(--shadow-sm) !important;
          }
        }
        .step-btn:active {
          transform: scale(0.98) !important;
        }
        .diagram-img:hover {
          transform: scale(1.03);
          opacity: 1 !important;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </section>
  );
}
