"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#hero" },
    { name: "About Us", href: "#about-esg" },
    { name: "Solutions", href: "#timeline" },
    { name: "Our Services", href: "#services" },
    { name: "Why Us", href: "#why-choose" },
    { name: "Calculator", href: "#calculator" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 100; // Account for the floating header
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
    <>
      <header
        style={{
          position: "fixed",
          top: "16px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "calc(100% - 32px)",
          maxWidth: "1200px",
          zIndex: 50,
          background: scrolled ? "rgba(255, 255, 255, 0.96)" : "rgba(255, 255, 255, 0.90)",
          backdropFilter: "blur(12px)",
          borderRadius: "16px",
          border: scrolled ? "1px solid rgba(15, 33, 18, 0.08)" : "1px solid rgba(167, 232, 182, 0.3)",
          boxShadow: scrolled ? "0 10px 30px rgba(15, 33, 18, 0.06)" : "0 4px 20px rgba(15, 33, 18, 0.03)",
          transition: "all 300ms var(--ease-out)",
        }}
      >
        <div
          className="container"
          style={{
            height: "72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
          }}
        >
          {/* Logo */}
          <a href="#" onClick={(e) => handleScrollTo(e, "#hero")} style={{ display: "flex", alignItems: "center" }}>
            <Image
              src="/images/logo-full.png"
              alt="Greenminds India"
              width={160}
              height={36}
              priority
              style={{ objectFit: "contain" }}
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: "none",
            }}
            className="desktop-nav"
          >
            <ul
              style={{
                display: "flex",
                gap: "28px",
                listStyle: "none",
              }}
            >
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleScrollTo(e, item.href)}
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "var(--color-primary)",
                      transition: "color 200ms ease",
                    }}
                    className="nav-link"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA Button */}
          <div style={{ display: "none" }} className="desktop-nav">
            <a
              href="#calculator"
              onClick={(e) => handleScrollTo(e, "#calculator")}
              className="btn btn-primary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "13px",
                padding: "8px 20px",
                background: "var(--color-secondary)",
                borderRadius: "9999px",
                color: "#ffffff"
              }}
            >
              Get Free Estimate
              <ArrowRight size={14} />
            </a>
          </div>

          {/* Hamburger Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "var(--color-primary)",
            }}
            className="mobile-toggle"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(6, 29, 21, 0.4)",
              backdropFilter: "blur(8px)",
              zIndex: 40,
              display: "flex",
              justifyContent: "flex-end",
            }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              style={{
                width: "80%",
                maxWidth: "360px",
                height: "100%",
                background: "var(--color-background)",
                boxShadow: "-10px 0 30px rgba(0, 0, 0, 0.1)",
                padding: "100px var(--space-lg) var(--space-xl)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-2xl)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <nav>
                <ul
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "var(--space-lg)",
                    listStyle: "none",
                  }}
                >
                  {navItems.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        onClick={(e) => handleScrollTo(e, item.href)}
                        style={{
                          fontSize: "20px",
                          fontWeight: 700,
                          color: "var(--color-primary)",
                          display: "block",
                          padding: "8px 0",
                        }}
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div style={{ marginTop: "auto" }}>
                <a
                  href="#calculator"
                  onClick={(e) => handleScrollTo(e, "#calculator")}
                  className="btn btn-primary"
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  Calculate Now
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @media (min-width: 769px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
        .nav-link:hover {
          color: var(--color-secondary) !important;
        }
      `}</style>
    </>
  );
}
