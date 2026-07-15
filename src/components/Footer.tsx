"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname() || "";
  const isExternal = pathname === "/about" || pathname.startsWith("/blog") || pathname === "/comparison" || pathname.startsWith("/services") || pathname.startsWith("/certifications");

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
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
    }
  };

  const quickLinks = [
    { name: "Home", href: isExternal ? "/" : "#hero" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: isExternal ? "/#services" : "#services" },
    { name: "Industries", href: isExternal ? "/#why-choose" : "#why-choose" },
    { name: "Certifications", href: "/certifications" },
    { name: "Blogs", href: "/blog" },
    { name: "Contact Us", href: isExternal ? "/#contact" : "#contact" }
  ];

  const servicesLinks = [
    { name: "Carbon Footprint Assessment", href: "/services/carbon-footprint-assessment" },
    { name: "ESG Consulting", href: "/services/esg-consulting" },
    { name: "CBAM Advisory", href: "/services/cbam-advisory" },
    { name: "EcoVadis Certification", href: "/services/ecovadis-consulting" },
    { name: "GPCB Compliance", href: "/services/gpcb-compliance" },
    { name: "BRSR Reporting", href: "/services/brsr-reporting" },
    { name: "ISO Certifications", href: "/services/iso-certifications" },
    { name: "Net Zero Strategy", href: "/services/net-zero-strategy" }
  ];

  return (
    <footer
      style={{
        background: "#ffffff",
        padding: "40px 0 30px",
        color: "#ffffff"
      }}
    >
      <div className="container">
        {/* Large Rounded Card Container */}
        <div
          style={{
            background: "var(--color-dark-green-section)",
            borderRadius: "32px",
            padding: "60px 48px",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 15px 35px rgba(15, 33, 18, 0.12)"
          }}
          className="footer-card"
        >
          {/* Dot pattern decor in corners */}
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "150px",
              height: "150px",
              backgroundImage: "url('/images/pattern-dots.png')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              opacity: 0.1,
              pointerEvents: "none"
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "150px",
              height: "150px",
              backgroundImage: "url('/images/pattern-dots.png')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              opacity: 0.1,
              pointerEvents: "none"
            }}
          />

          <div className="footer-card-grid" style={{ position: "relative", zIndex: 3 }}>
            {/* Column 1: Logo & Badges */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* White card container for logo */}
              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "12px",
                  padding: "16px 20px",
                  display: "inline-block",
                  alignSelf: "flex-start"
                }}
              >
                <Image
                  src="/images/logo-full.png"
                  alt="Greenminds India"
                  width={200}
                  height={45}
                  style={{ objectFit: "contain" }}
                />
              </div>

              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.6,
                  color: "rgba(255, 255, 255, 0.75)",
                  margin: 0
                }}
              >
                Helping businesses seamlessly integrate sustainable practices into their day-to-day activities.
              </p>

              {/* Trust Badges */}
              <div style={{ display: "flex", gap: "12px", alignItems: "center", marginTop: "12px" }}>
                <div style={{ position: "relative", width: "70px", height: "70px", background: "#ffffff", borderRadius: "8px", padding: "4px" }}>
                  <Image
                    src="/images/cert-esg.png"
                    alt="ESG-R Certificate"
                    fill
                    style={{ objectFit: "contain", padding: "6px" }}
                  />
                </div>
                <div style={{ position: "relative", width: "70px", height: "70px", background: "#ffffff", borderRadius: "8px", padding: "4px" }}>
                  <Image
                    src="/images/cert-iso.png"
                    alt="ISO 14064 Certified"
                    fill
                    style={{ objectFit: "contain", padding: "6px" }}
                  />
                </div>
                <div style={{ position: "relative", width: "70px", height: "70px", background: "#ffffff", borderRadius: "8px", padding: "4px" }}>
                  <Image
                    src="/images/cert-nisa.png"
                    alt="ESG Risk Analyst"
                    fill
                    style={{ objectFit: "contain", padding: "6px" }}
                  />
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  fontFamily: "'Outfit', sans-serif",
                  color: "#ffffff",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
                  paddingBottom: "8px",
                  margin: 0
                }}
              >
                Quick Links
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px" }}>
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleScrollTo(e, link.href)}
                      className="f-link"
                      style={{ color: "rgba(255, 255, 255, 0.8)", transition: "color 150ms ease", textDecoration: "none" }}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Services */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  fontFamily: "'Outfit', sans-serif",
                  color: "#ffffff",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
                  paddingBottom: "8px",
                  margin: 0
                }}
              >
                Services
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px", fontSize: "13px" }}>
                {servicesLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleScrollTo(e, link.href)}
                      className="f-link"
                      style={{ color: "rgba(255, 255, 255, 0.8)", transition: "color 150ms ease", textDecoration: "none" }}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact details */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  fontFamily: "'Outfit', sans-serif",
                  color: "#ffffff",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
                  paddingBottom: "8px",
                  margin: 0
                }}
              >
                Contact Us
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "13px", lineHeight: 1.5, color: "rgba(255, 255, 255, 0.85)" }}>
                <div>
                  <strong style={{ display: "block", color: "var(--color-mint)", marginBottom: "4px" }}>Rajkot Office:</strong>
                  Office No. 527 - Unity Plus, Fieldmarshal Circle (Speedwell Chowk), Mota Mava, Rajkot, Gujarat 360004
                </div>
                <div>
                  <strong style={{ display: "block", color: "var(--color-mint)", marginBottom: "4px" }}>Bharuch Office:</strong>
                  32, Amardeep Complex, Falshruti Nagar, besides Super Market, Bharuch, Gujarat 392001
                </div>
                <div>
                  <strong style={{ display: "block", color: "var(--color-mint)", marginBottom: "4px" }}>Call Us:</strong>
                  +91 73839 18294 | +91 90162 24269
                </div>
                <div>
                  <strong style={{ display: "block", color: "var(--color-mint)", marginBottom: "4px" }}>Email:</strong>
                  <a href="mailto:info@greenmindsindia.in" style={{ color: "#ffffff", textDecoration: "underline" }}>
                    info@greenmindsindia.in
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer copyright outside card */}
        <div style={{ textAlign: "center", marginTop: "30px", fontSize: "14px", color: "var(--color-secondary)", fontWeight: 600 }}>
          Greenminds india © 2026, All rights reserved.
        </div>
      </div>

      <style jsx global>{`
        .footer-card-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }
        @media (min-width: 576px) {
          .footer-card-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (min-width: 992px) {
          .footer-card-grid {
            grid-template-columns: 1.15fr 0.75fr 1.1fr 1fr;
            gap: 48px;
          }
        }
        .f-link:hover {
          color: var(--color-mint) !important;
          padding-left: 2px;
        }
        .footer-card a {
          transition: all 150ms ease;
        }
      `}</style>
    </footer>
  );
}
