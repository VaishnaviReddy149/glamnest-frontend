"use client"

import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"

const categories = [
  {
    name: "Nail Extensions",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=85",
    href: "/salons?category=Nail Extensions",
  },
  {
    name: "Hair Styling",
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400&q=85",
    href: "/salons?category=Hair Styling",
  },
  {
    name: "Facial & Skin",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&q=85",
    href: "/salons?category=Facial",
  },
  {
    name: "Bridal Makeup",
    image: "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=400&q=85",
    href: "/salons?category=Makeup",
  },
  {
    name: "Waxing",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&q=85",
    href: "/salons?category=Waxing",
  },
  {
    name: "Spa & Wellness",
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=400&q=85",
    href: "/salons?category=Spa",
  },
  {
    name: "Pedicure",
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&q=85",
    href: "/salons?category=Pedicure",
  },
  {
    name: "Threading",
    image: "https://images.unsplash.com/photo-1500840216050-6ffa99d75160?w=400&q=85",
    href: "/salons?category=Threading",
  },
]

function CircleCard({ cat, index }) {
  const router = useRouter()
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      onClick={() => router.push(cat.href)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "14px",
        cursor: "pointer",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.6s ease ${index * 0.07}s, transform 0.6s ease ${index * 0.07}s`,
      }}
    >
      <div style={{
        width: "140px",
        height: "140px",
        borderRadius: "50%",
        overflow: "hidden",
        border: hovered ? "3px solid var(--caramel)" : "3px solid var(--beige)",
        transform: hovered ? "scale(1.08)" : "scale(1)",
        transition: "all 0.35s cubic-bezier(0.34,1.56,0.64,1)",
        boxShadow: hovered
          ? "0 16px 40px rgba(100,60,20,0.20)"
          : "0 4px 20px rgba(100,60,20,0.10)",
        flexShrink: 0,
      }}>
        <img
          src={cat.image}
          alt={cat.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hovered ? "scale(1.1)" : "scale(1)",
            transition: "transform 0.5s ease",
          }}
        />
      </div>
      <span style={{
        fontFamily: "var(--font-inter)",
        fontSize: "13px",
        fontWeight: hovered ? "600" : "500",
        color: hovered ? "var(--caramel2)" : "var(--muted2)",
        letterSpacing: "0.5px",
        textAlign: "center",
        transition: "all 0.25s ease",
      }}>
        {cat.name}
      </span>
    </div>
  )
}

export default function CategoriesSection() {
  return (
    <section style={{
      padding: "72px 48px",
      background: "var(--cream)",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "18px",
          }}>
            <div style={{ width: "40px", height: "1px", background: "var(--caramel)" }} />
            <span style={{
              fontFamily: "var(--font-inter)",
              fontSize: "11px",
              fontWeight: "600",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "var(--caramel)",
            }}>
              Browse by Category
            </span>
            <div style={{ width: "40px", height: "1px", background: "var(--caramel)" }} />
          </div>
          <h2 style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(30px, 4vw, 46px)",
            fontWeight: "700",
            color: "var(--dark)",
            lineHeight: "1.2",
            marginBottom: "14px",
          }}>
            Every Beauty Ritual,{" "}
            <span style={{
              fontStyle: "italic",
              fontWeight: "400",
              color: "var(--caramel)",
            }}>
              All in One Place
            </span>
          </h2>
          <p style={{
            fontFamily: "var(--font-inter)",
            fontSize: "16px",
            color: "var(--muted)",
            lineHeight: "1.8",
            maxWidth: "480px",
            margin: "0 auto",
          }}>
            From everyday indulgences to once-in-a-lifetime transformations — find the perfect service crafted just for you.
          </p>
        </div>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "40px 48px",
        }}>
          {categories.map((cat, i) => (
            <CircleCard key={cat.name} cat={cat} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}