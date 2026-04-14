"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Categories", href: "/categories" },
  { label: "Featured", href: "/featured" },
  { label: "Top Rated", href: "/top-rated" },
  { label: "Appointments", href: "/appointments" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav style={{
      position: "fixed",
      top: 0, left: 0, right: 0,
      zIndex: 1000,
      height: "72px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 48px",
      transition: "all 0.4s ease",
      background: scrolled
        ? "rgba(253,250,246,0.96)"
        : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled
        ? "1px solid rgba(201,169,110,0.15)"
        : "none",
      boxShadow: scrolled ? "0 2px 20px rgba(100,60,20,0.08)" : "none",
    }}>

      {/* Logo — left */}
      <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
        <span style={{
          fontFamily: "var(--font-playfair)",
          fontSize: "22px",
          fontWeight: "700",
          color: scrolled ? "var(--brown)" : "white",
          letterSpacing: "1px",
          transition: "color 0.3s",
        }}>
          Glam<span style={{ color: "var(--gold)" }}>Nest</span>
        </span>
      </Link>

      {/* Nav links — center */}
      <div style={{
        display: "flex",
        gap: "28px",
        alignItems: "center",
        position: "absolute",
        left: "50%",
        transform: "translateX(-50%)",
      }}>
        {navLinks.map((link) => (
          <Link key={link.label} href={link.href} style={{
            fontFamily: "var(--font-inter)",
            fontSize: "13px",
            fontWeight: "500",
            color: scrolled ? "var(--muted2)" : "rgba(255,255,255,0.88)",
            textDecoration: "none",
            letterSpacing: "0.4px",
            transition: "color 0.2s",
          }}>
            {link.label}
          </Link>
        ))}
      </div>

      {/* Login / Signup — right */}
      <div style={{
        display: "flex",
        gap: "12px",
        alignItems: "center",
        flexShrink: 0,
      }}>
        <Link href="/login" style={{
          fontFamily: "var(--font-inter)",
          fontSize: "13px",
          fontWeight: "500",
          color: scrolled ? "var(--brown)" : "rgba(255,255,255,0.88)",
          textDecoration: "none",
          letterSpacing: "0.3px",
          transition: "color 0.3s",
        }}>
          Login
        </Link>
        <Link href="/signup" style={{
          fontFamily: "var(--font-inter)",
          fontSize: "13px",
          fontWeight: "600",
          background: "var(--caramel)",
          color: "white",
          textDecoration: "none",
          padding: "9px 22px",
          borderRadius: "30px",
          letterSpacing: "0.3px",
          boxShadow: "0 4px 14px rgba(196,154,108,0.35)",
          transition: "all 0.3s",
        }}>
          Sign Up
        </Link>
      </div>

    </nav>
  )
}