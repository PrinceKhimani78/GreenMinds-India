"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Instagram, MessageCircle, Facebook, Linkedin, MessageSquare, X } from "lucide-react";

export default function FloatingContacts() {
  const [isOpen, setIsOpen] = useState(false);

  const contacts = [
    { icon: <Phone size={18} />, color: "#128C7E", href: "tel:+919999999999", label: "Phone" },
    { icon: <Instagram size={18} />, color: "#E1306C", href: "https://instagram.com", label: "Instagram" },
    { icon: <MessageCircle size={18} />, color: "#25D366", href: "https://wa.me/919999999999", label: "WhatsApp" },
    { icon: <Facebook size={18} />, color: "#1877F2", href: "https://facebook.com", label: "Facebook" },
    { icon: <Linkedin size={18} />, color: "#0077B5", href: "https://linkedin.com", label: "LinkedIn" }
  ];

  return (
    <div
      style={{
        position: "fixed",
        right: "24px",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px"
      }}
    >
      {/* Animated Pop-up Stack */}
      <AnimatePresence>
        {isOpen && (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {contacts.map((contact, idx) => (
              <motion.a
                key={contact.label}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                  delay: (contacts.length - 1 - idx) * 0.05
                }}
                whileHover={{ scale: 1.1, x: -4 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  background: "#ffffff",
                  color: "#0f5945", // Green icons
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 6px 20px rgba(15, 33, 18, 0.1)",
                  border: "1px solid rgba(167, 232, 182, 0.4)",
                  textDecoration: "none",
                  cursor: "pointer"
                }}
                title={contact.label}
              >
                {contact.icon}
              </motion.a>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button (The bottom circle representing the trigger / close icon) */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          background: "#ffffff",
          color: "#0f5945",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 6px 20px rgba(15, 33, 18, 0.12)",
          border: "1px solid rgba(167, 232, 182, 0.5)",
          cursor: "pointer",
          outline: "none"
        }}
        title={isOpen ? "Close menu" : "Contact us"}
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
        </motion.div>
      </motion.button>
    </div>
  );
}
