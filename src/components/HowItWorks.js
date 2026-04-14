"use client"

import { useEffect, useRef, useState } from "react"

const steps = [
  {
    number: "01",
    title: "Discover & Explore",
    desc: "Browse our thoughtfully curated collection of beauty destinations — by category, location, or the mood you are in today.",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=500&q=85",
    alt: "Woman exploring beauty on phone",
  },
  {
    number: "02",
    title: "Choose Your Haven",
    desc: "Explore rich salon profiles with full service menus, transparent pricing, gorgeous galleries and honest customer reviews.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&q=85",
    alt: "Woman at beauty salon reception",
  },
  {
    number: "03",
    title: "Reserve Instantly",
    desc: "Select your desired service, choose a time that suits your schedule and confirm your booking in just a few elegant taps.",
    image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=500&q=85",
    alt: "Woman booking appointment",
  },
  {
    number: "04",
    title: "Arrive & Radiate",
    desc: "Walk in, surrender to the experience, walk out absolutely glowing. Share your story to inspire the next beautiful woman.",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500&q=85",
    alt: "Glowing woman after beauty treatment",
  },
]

function StepRow({ step, index }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)
  const isEven = index % 2 === 1

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "64px",
        flexDirection: isEven ? "row-reverse" : "row",
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0)"
          : `translateY(40px)`,
        transition: `all 0.8s ease ${index * 0.15}s`,
      }}
    >
      {/* Oval image */}
      <div style={{
        flexShrink: 0,
        width: "260px",
        height: "320px",
        borderRadius: "50% / 40%",
        overflow: "hidden",
        border: "4px solid var(--cream2)",
        boxShadow: "0 16px 48px rgba(100,60,20,0.14)",
      }}>
        <img
          src={step.image}
          alt={step.alt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Text */}
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: "var(--font-playfair)",
          fontSize: "72px",
          fontWeight: "700",
          color: "rgba(201,169,110,0.15)",
          lineHeight: "1",
          marginBottom: "8px",
          userSelect: "none",
        }}>
          {step.number}
        </div>
        <h3 style={{
          fontFamily: "var(--font-playfair)",
          fontSize: "28px",
          fontWeight: "700",
          color: "var(--dark)",
          marginBottom: "16px",
          lineHeight: "1.3",
        }}>
          {step.title}
        </h3>
        <p style={{
          fontFamily: "var(--font-inter)",
          fontSize: "16px",
          color: "var(--muted)",
          lineHeight: "1.85",
          maxWidth: "440px",
        }}>
          {step.desc}
        </p>
        <div style={{
          width: "40px",
          height: "2px",
          background: "var(--caramel)",
          marginTop: "24px",
          borderRadius: "2px",
        }} />
      </div>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <section style={{
      padding: "96px 48px",
      background: "var(--cream)",
    }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>

        <div style={{ textAlign: "center", marginBottom: "80px" }}>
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
              How It Works
            </span>
            <div style={{ width: "40px", height: "1px", background: "var(--caramel)" }} />
          </div>
          <h2 style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(30px, 4vw, 46px)",
            fontWeight: "700",
            color: "var(--dark)",
            lineHeight: "1.2",
          }}>
            Your Beauty Journey,{" "}
            <span style={{
              fontStyle: "italic",
              fontWeight: "400",
              color: "var(--caramel)",
            }}>
              Effortlessly Crafted
            </span>
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "80px" }}>
          {steps.map((step, i) => (
            <StepRow key={step.number} step={step} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}