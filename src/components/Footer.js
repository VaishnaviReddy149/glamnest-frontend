import Link from "next/link"

export default function Footer() {
  return (
    <footer style={{
      background: "linear-gradient(135deg, #1a0e08 0%, #2d1a0e 60%, #1a100a 100%)",
      color: "white",
      padding: "72px 48px 32px",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Decorative */}
      <div style={{
        position: "absolute",
        top: "-120px", right: "-120px",
        width: "400px", height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>

        {/* Top */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1.5fr",
          gap: "48px",
          marginBottom: "56px",
        }}>

          {/* Brand */}
          <div>
            <h2 style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "26px",
              fontWeight: "700",
              color: "var(--gold)",
              marginBottom: "16px",
              letterSpacing: "0.5px",
            }}>
              GlamNest
            </h2>
            <p style={{
              fontFamily: "var(--font-inter)",
              fontSize: "14px",
              color: "rgba(255,255,255,0.42)",
              lineHeight: "1.9",
              maxWidth: "240px",
              marginBottom: "28px",
            }}>
              Your most trusted companion for discovering the finest beauty salons, studios and parlors — all in one exquisite destination.
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              {["Instagram", "Facebook", "LinkedIn"].map((s) => (
                <div key={s} style={{
                  width: "36px", height: "36px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "13px", cursor: "pointer",
                  color: "rgba(255,255,255,0.5)",
                  fontFamily: "var(--font-inter)",
                  fontWeight: "600",
                  transition: "all 0.2s",
                }}>
                  {s[0]}
                </div>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 style={{
              fontFamily: "var(--font-inter)",
              fontSize: "11px",
              fontWeight: "600",
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.6)",
              marginBottom: "22px",
            }}>
              Explore
            </h4>
            {["All Salons", "Categories", "Top Rated", "Near Me", "New Listings"].map((item) => (
              <Link key={item} href="/" style={{
                display: "block",
                fontFamily: "var(--font-inter)",
                fontSize: "13px",
                color: "rgba(255,255,255,0.38)",
                textDecoration: "none",
                marginBottom: "12px",
                transition: "color 0.2s",
              }}>
                {item}
              </Link>
            ))}
          </div>

          {/* Business */}
          <div>
            <h4 style={{
              fontFamily: "var(--font-inter)",
              fontSize: "11px",
              fontWeight: "600",
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.6)",
              marginBottom: "22px",
            }}>
              For Business
            </h4>
            {["List Your Salon", "Dashboard", "Analytics", "Pricing", "Success Stories"].map((item) => (
              <Link key={item} href="/" style={{
                display: "block",
                fontFamily: "var(--font-inter)",
                fontSize: "13px",
                color: "rgba(255,255,255,0.38)",
                textDecoration: "none",
                marginBottom: "12px",
              }}>
                {item}
              </Link>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{
              fontFamily: "var(--font-inter)",
              fontSize: "11px",
              fontWeight: "600",
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.6)",
              marginBottom: "22px",
            }}>
              Stay in the Loop
            </h4>
            <p style={{
              fontFamily: "var(--font-inter)",
              fontSize: "13px",
              color: "rgba(255,255,255,0.38)",
              lineHeight: "1.8",
              marginBottom: "18px",
            }}>
              The latest beauty trends, new salon listings and exclusive offers — delivered to you.
            </p>
            <input
              type="email"
              placeholder="Your email address"
              style={{
                width: "100%",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: "10px",
                padding: "11px 14px",
                color: "white",
                fontSize: "13px",
                fontFamily: "var(--font-inter)",
                outline: "none",
                marginBottom: "10px",
              }}
            />
            <button style={{
              width: "100%",
              background: "var(--caramel)",
              border: "none",
              borderRadius: "10px",
              padding: "11px",
              color: "white",
              fontFamily: "var(--font-inter)",
              fontSize: "13px",
              fontWeight: "600",
              cursor: "pointer",
              letterSpacing: "0.3px",
              transition: "background 0.2s",
            }}>
              Subscribe
            </button>
          </div>

        </div>

        {/* Divider */}
        <div style={{
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.25), transparent)",
          marginBottom: "28px",
        }} />

        {/* Bottom */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}>
          <p style={{
            fontFamily: "var(--font-inter)",
            fontSize: "12px",
            color: "rgba(255,255,255,0.25)",
          }}>
            © 2026 GlamNest. All rights reserved.
          </p>
          <p style={{
            fontFamily: "var(--font-inter)",
            fontSize: "12px",
            color: "rgba(255,255,255,0.25)",
          }}>
            Made with love, for every woman.
          </p>
        </div>

      </div>
    </footer>
  )
}