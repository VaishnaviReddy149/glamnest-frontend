"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

const slides = [
  {
    image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=1920&q=90",
    tag: "Welcome to GlamNest",
    heading: "Where Every Woman",
    headingItalic: "Deserves to Glow",
    sub: "Your one destination to discover, compare and book the finest beauty experiences — curated with love, crafted for you.",
    cta: "Explore Now",
    ctaLink: "/salons",
  },
  {
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1920&q=90",
    tag: "Nail Extensions & Art",
    heading: "Where Every Detail",
    headingItalic: "Is Perfected",
    sub: "From delicate gel extensions to bold chrome nail art — find nail artists who treat your hands like a canvas.",
    cta: "Find Nail Studios",
    ctaLink: "/salons?category=Nail Extensions",
  },
  {
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&q=90",
    tag: "Hair Styling & Color",
    heading: "Transform",
    headingItalic: "Your Crown",
    sub: "Balayage, keratin, bridal styling or a simple blowout — discover hair salons that understand your every strand.",
    cta: "Find Hair Salons",
    ctaLink: "/salons?category=Hair Styling",
  },
  {
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1920&q=90",
    tag: "Facial & Skin Therapy",
    heading: "Restore. Rejuvenate.",
    headingItalic: "Radiate.",
    sub: "HydraFacials, glow treatments, deep cleansing rituals — uncover the skin you have always deserved.",
    cta: "Find Skin Studios",
    ctaLink: "/salons?category=Facial",
  },
  {
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1920&q=90",
    tag: "Bridal & Party Makeup",
    heading: "Wear Your",
    headingItalic: "Confidence",
    sub: "Bridal suites, editorial glam and everyday artistry — find makeup artists who bring your vision to life.",
    cta: "Find Makeup Artists",
    ctaLink: "/salons?category=Makeup",
  },
  {
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&q=90",
    tag: "Spa & Wellness",
    heading: "Surrender to",
    headingItalic: "Pure Serenity",
    sub: "Body wraps, aromatherapy, hot stone massages — escape the ordinary and melt into a world of calm.",
    cta: "Find Spas",
    ctaLink: "/salons?category=Spa",
  },
  {
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=1920&q=90",
    tag: "Manicure & Pedicure",
    heading: "Luxury from",
    headingItalic: "Head to Toe",
    sub: "Spa pedicures, French manicures, gel art — because the finest details of your look deserve the finest care.",
    cta: "Find Nail Spas",
    ctaLink: "/salons?category=Pedicure",
  },
]

export default function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const timer = setInterval(() => goToNext(), 5000)
    return () => clearInterval(timer)
  }, [current])

  const goToSlide = (index) => {
    if (animating || index === current) return
    setAnimating(true)
    setTimeout(() => {
      setCurrent(index)
      setAnimating(false)
    }, 400)
  }

  const goToNext = () => goToSlide((current + 1) % slides.length)
  const slide = slides[current]

  return (
    <section style={{
      position: "relative",
      width: "100%",
      height: "100vh",
      minHeight: "640px",
      overflow: "hidden",
    }}>

      {/* Background images */}
      {slides.map((s, i) => (
        <div key={i} style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url('${s.image}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "opacity 0.9s ease, transform 6s ease",
          opacity: i === current ? 1 : 0,
          transform: i === current ? "scale(1.04)" : "scale(1)",
          zIndex: 0,
        }} />
      ))}

      {/* Warm dark overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(105deg, rgba(20,10,5,0.82) 0%, rgba(20,10,5,0.62) 50%, rgba(20,10,5,0.35) 100%)",
        zIndex: 1,
      }} />

      {/* Bottom fade */}
      <div style={{
        position: "absolute",
        bottom: 0, left: 0, right: 0,
        height: "160px",
        background: "linear-gradient(to top, rgba(20,10,5,0.55), transparent)",
        zIndex: 2,
      }} />

      {/* Content */}
      <div style={{
        position: "absolute",
        inset: 0,
        zIndex: 3,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 8vw",
        maxWidth: "860px",
      }}>

        {/* Tag */}
        <div
          key={`tag-${current}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "22px",
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(16px)" : "translateY(0)",
            transition: "all 0.6s ease 0.1s",
          }}
        >
          <div style={{ width: "28px", height: "1px", background: "var(--gold)" }} />
          <span style={{
            fontFamily: "var(--font-inter)",
            fontSize: "11px",
            fontWeight: "600",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "var(--gold)",
          }}>
            {slide.tag}
          </span>
        </div>

        {/* Main heading — always white */}
        <h1
          key={`h-${current}`}
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(42px, 6vw, 76px)",
            fontWeight: "700",
            lineHeight: "1.12",
            color: "#ffffff",
            marginBottom: "4px",
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(20px)" : "translateY(0)",
            transition: "all 0.6s ease 0.2s",
            textShadow: "0 2px 20px rgba(0,0,0,0.3)",
          }}
        >
          {slide.heading}
        </h1>

        {/* Italic heading — gold with text shadow for visibility */}
        <h1
          key={`hi-${current}`}
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(42px, 6vw, 76px)",
            fontWeight: "400",
            fontStyle: "italic",
            lineHeight: "1.12",
            color: "#e8c07a",
            marginBottom: "26px",
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(20px)" : "translateY(0)",
            transition: "all 0.6s ease 0.3s",
            textShadow: "0 2px 24px rgba(0,0,0,0.5), 0 0 40px rgba(232,192,122,0.2)",
          }}
        >
          {slide.headingItalic}
        </h1>

        {/* Subtitle */}
        <p
          key={`sub-${current}`}
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "clamp(14px, 1.5vw, 17px)",
            fontWeight: "400",
            color: "rgba(255,255,255,0.80)",
            lineHeight: "1.85",
            maxWidth: "500px",
            marginBottom: "38px",
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(20px)" : "translateY(0)",
            transition: "all 0.6s ease 0.4s",
            textShadow: "0 1px 8px rgba(0,0,0,0.3)",
          }}
        >
          {slide.sub}
        </p>

        {/* CTA buttons */}
        <div
          key={`cta-${current}`}
          style={{
            display: "flex",
            gap: "14px",
            alignItems: "center",
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(20px)" : "translateY(0)",
            transition: "all 0.6s ease 0.5s",
          }}
        >
          <button
            onClick={() => router.push(slide.ctaLink)}
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "14px",
              fontWeight: "600",
              background: "var(--caramel)",
              color: "white",
              border: "none",
              padding: "13px 34px",
              borderRadius: "40px",
              cursor: "pointer",
              letterSpacing: "0.4px",
              boxShadow: "0 6px 24px rgba(196,154,108,0.45)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--caramel2)"
              e.currentTarget.style.transform = "translateY(-2px)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--caramel)"
              e.currentTarget.style.transform = "translateY(0)"
            }}
          >
            {slide.cta}
          </button>
          <button
            onClick={() => router.push("/salons")}
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "14px",
              fontWeight: "500",
              background: "transparent",
              color: "rgba(255,255,255,0.88)",
              border: "1.5px solid rgba(255,255,255,0.35)",
              padding: "12px 30px",
              borderRadius: "40px",
              cursor: "pointer",
              letterSpacing: "0.3px",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.12)"
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.6)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent"
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)"
            }}
          >
            View All Salons
          </button>
        </div>
      </div>

      {/* Dots */}
      <div style={{
        position: "absolute",
        bottom: "36px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 4,
        display: "flex",
        gap: "10px",
        alignItems: "center",
      }}>
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            style={{
              width: i === current ? "28px" : "7px",
              height: "7px",
              borderRadius: "4px",
              background: i === current
                ? "var(--gold)"
                : "rgba(255,255,255,0.35)",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.4s ease",
            }}
          />
        ))}
      </div>

      {/* Counter */}
      <div style={{
        position: "absolute",
        bottom: "40px",
        right: "48px",
        zIndex: 4,
        fontFamily: "var(--font-inter)",
        fontSize: "12px",
        color: "rgba(255,255,255,0.45)",
        letterSpacing: "1.5px",
      }}>
        {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
      </div>

    </section>
  )
}