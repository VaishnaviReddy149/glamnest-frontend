"use client"

import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"

const salons = [
  {
    id: 1,
    name: "Blush & Bloom Studio",
    category: "Nail Extensions · Manicure · Gel Art",
    rating: 4.9,
    reviews: 234,
    location: "Downtown, New York",
    price: "From $25",
    badge: "Top Rated",
    image: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=600&q=85",
  },
  {
    id: 2,
    name: "Glow Up Parlour",
    category: "Facial · HydraFacial · Skin Therapy",
    rating: 4.8,
    reviews: 189,
    location: "Midtown, New York",
    price: "From $40",
    badge: "New",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=85",
  },
  {
    id: 3,
    name: "The Hair Lounge",
    category: "Balayage · Keratin · Hair Spa",
    rating: 4.9,
    reviews: 312,
    location: "Brooklyn, New York",
    price: "From $35",
    badge: "Fan Favourite",
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=85",
  },
  {
    id: 4,
    name: "Serenity Spa & Wax",
    category: "Waxing · Threading · Luxury Pedicure",
    rating: 4.7,
    reviews: 156,
    location: "Queens, New York",
    price: "From $20",
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&q=85",
  },
]

function SalonCard({ salon, index }) {
  const router = useRouter()
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      onClick={() => router.push(`/salons/${salon.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "white",
        borderRadius: "20px",
        overflow: "hidden",
        cursor: "pointer",
        border: "1px solid rgba(201,169,110,0.15)",
        boxShadow: hovered
          ? "0 20px 48px rgba(100,60,20,0.16)"
          : "0 2px 16px rgba(100,60,20,0.07)",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        opacity: visible ? 1 : 0,
        transition: `
          opacity 0.6s ease ${index * 0.1}s,
          transform 0.4s ease,
          box-shadow 0.4s ease
        `,
      }}
    >
      <div style={{
        position: "relative",
        height: "200px",
        overflow: "hidden",
      }}>
        <img
          src={salon.image}
          alt={salon.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hovered ? "scale(1.07)" : "scale(1)",
            transition: "transform 0.6s ease",
          }}
        />
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(26,14,8,0.45) 0%, transparent 55%)",
        }} />
        <div style={{
          position: "absolute",
          top: "14px",
          left: "14px",
          background: "rgba(253,250,246,0.92)",
          backdropFilter: "blur(8px)",
          padding: "4px 12px",
          borderRadius: "20px",
          fontSize: "11px",
          fontWeight: "600",
          color: "var(--caramel2)",
          letterSpacing: "0.3px",
        }}>
          {salon.badge}
        </div>
        <div style={{
          position: "absolute",
          bottom: "14px",
          right: "14px",
          background: "var(--caramel)",
          padding: "5px 14px",
          borderRadius: "20px",
          fontSize: "12px",
          fontWeight: "700",
          color: "white",
        }}>
          {salon.price}
        </div>
      </div>

      <div style={{ padding: "20px 20px 22px" }}>
        <h3 style={{
          fontFamily: "var(--font-playfair)",
          fontSize: "17px",
          fontWeight: "700",
          color: "var(--dark)",
          marginBottom: "5px",
        }}>
          {salon.name}
        </h3>
        <p style={{
          fontFamily: "var(--font-inter)",
          fontSize: "12px",
          color: "var(--muted)",
          marginBottom: "14px",
          letterSpacing: "0.2px",
        }}>
          {salon.category}
        </p>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <span style={{ color: "#c9a96e", fontSize: "14px" }}>★</span>
            <span style={{
              fontFamily: "var(--font-inter)",
              fontSize: "13px",
              fontWeight: "700",
              color: "var(--dark)",
            }}>
              {salon.rating}
            </span>
            <span style={{
              fontFamily: "var(--font-inter)",
              fontSize: "12px",
              color: "var(--muted)",
            }}>
              ({salon.reviews})
            </span>
          </div>
          <span style={{
            fontFamily: "var(--font-inter)",
            fontSize: "12px",
            color: "var(--muted)",
          }}>
            📍 {salon.location}
          </span>
        </div>
        <button style={{
          width: "100%",
          background: hovered ? "var(--brown)" : "var(--cream)",
          color: hovered ? "white" : "var(--brown)",
          border: "1.5px solid var(--beige2)",
          borderRadius: "12px",
          padding: "11px",
          fontFamily: "var(--font-inter)",
          fontSize: "13px",
          fontWeight: "600",
          cursor: "pointer",
          letterSpacing: "0.4px",
          transition: "all 0.3s ease",
        }}>
          Book an Appointment
        </button>
      </div>
    </div>
  )
}

export default function FeaturedSalons() {
  const router = useRouter()

  return (
    <section style={{
      padding: "72px 48px",
      background: "white",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "56px",
          flexWrap: "wrap",
          gap: "20px",
        }}>
          <div>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "14px",
            }}>
              <div style={{ width: "32px", height: "1px", background: "var(--caramel)" }} />
              <span style={{
                fontFamily: "var(--font-inter)",
                fontSize: "11px",
                fontWeight: "600",
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: "var(--caramel)",
              }}>
                Featured Salons
              </span>
            </div>
            <h2 style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(30px, 4vw, 44px)",
              fontWeight: "700",
              color: "var(--dark)",
              lineHeight: "1.2",
            }}>
              Handpicked for{" "}
              <span style={{
                fontStyle: "italic",
                fontWeight: "400",
                color: "var(--caramel)",
              }}>
                Discerning Tastes
              </span>
            </h2>
          </div>
          <button
            onClick={() => router.push("/salons")}
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "13px",
              fontWeight: "600",
              background: "transparent",
              color: "var(--brown)",
              border: "1.5px solid var(--beige2)",
              padding: "11px 28px",
              borderRadius: "30px",
              cursor: "pointer",
              letterSpacing: "0.4px",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--brown)"
              e.currentTarget.style.color = "white"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent"
              e.currentTarget.style.color = "var(--brown)"
            }}
          >
            View All Salons →
          </button>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "24px",
        }}>
          {salons.map((salon, i) => (
            <SalonCard key={salon.id} salon={salon} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}