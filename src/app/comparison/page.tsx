"use client";

import React, { useState } from "react";

export default function ComparisonPage() {
  const [zoom, setZoom] = useState<number>(100);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "sans-serif" }}>
      {/* Header Controls */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 24px", background: "#1e293b", borderBottom: "1px solid #334155", zIndex: 10 }}>
        <div>
          <h1 style={{ fontSize: "18px", margin: 0, fontWeight: 600 }}>Figma Design vs. Implemented Website</h1>
          <p style={{ fontSize: "12px", color: "#94a3b8", margin: "4px 0 0 0" }}>Left: Figma Preview (thumbnail.png) | Right: Live Next.js Webpage</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <label style={{ fontSize: "14px", fontWeight: 500 }}>Figma Zoom: {zoom}%</label>
          <input
            type="range"
            min="20"
            max="200"
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            style={{ cursor: "pointer" }}
          />
          <button
            onClick={() => setZoom(100)}
            style={{ padding: "6px 12px", background: "#334155", border: "1px solid #475569", borderRadius: "6px", color: "#f8fafc", fontSize: "12px", cursor: "pointer" }}
          >
            Reset
          </button>
        </div>
      </header>

      {/* Split Screen Container */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Left Side: Figma Thumbnail */}
        <div style={{ width: "50%", borderRight: "2px solid #334155", overflow: "auto", padding: "20px", display: "flex", justifyContent: "center", alignItems: "flex-start", background: "#090d16" }}>
          <img
            src="/thumbnail.png"
            alt="Figma Thumbnail Design"
            style={{
              width: `${zoom}%`,
              height: "auto",
              objectFit: "contain",
              borderRadius: "8px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
              transition: "width 150ms ease"
            }}
          />
        </div>

        {/* Right Side: Live IFrame */}
        <div style={{ width: "50%", background: "#f8fafc", overflow: "hidden" }}>
          <iframe
            src="/"
            title="Live Implementation"
            style={{
              width: "100%",
              height: "100%",
              border: "none",
              background: "#ffffff"
            }}
          />
        </div>
      </div>
    </div>
  );
}
