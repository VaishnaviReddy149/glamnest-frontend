"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e) => {
  e.preventDefault()
  setLoading(true)

  try {
    const { loginUser } = await import("@/lib/api")
    const result = await loginUser({ email, password })

    if (result.token) {
      localStorage.setItem("token", result.token)
      localStorage.setItem("user", JSON.stringify(result.user))
      router.push("/")
    } else {
      alert(result.message || "Invalid email or password")
    }
  } catch (err) {
    alert("Could not connect to server")
  } finally {
    setLoading(false)
  }
}

  return (
    <main style={{
      minHeight: "100vh",
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
    }}>

      {/* Full screen background image */}
      <div style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=90')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }} />

      {/* Dark warm overlay */}
      <div style={{
        position: "fixed",
        inset: 0,
        zIndex: 1,
        background: "linear-gradient(135deg, rgba(26,14,8,0.75) 0%, rgba(74,44,26,0.65) 50%, rgba(26,14,8,0.75) 100%)",
      }} />

      {/* Floating glass card */}
      <div style={{
        position: "relative",
        zIndex: 2,
        width: "100%",
        maxWidth: "440px",
        background: "rgba(253,250,246,0.92)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRadius: "28px",
        padding: "48px 44px",
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow: "0 24px 80px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.15)",
      }}>

        {/* Logo */}
        <div style={{
          textAlign: "center",
          marginBottom: "32px",
        }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <span style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "28px",
              fontWeight: "700",
              color: "var(--brown)",
              letterSpacing: "0.5px",
            }}>
              Glam<span style={{ color: "var(--caramel)" }}>Nest</span>
            </span>
          </Link>
          <div style={{
            width: "40px",
            height: "2px",
            background: "var(--caramel)",
            margin: "12px auto 0",
            borderRadius: "2px",
          }} />
        </div>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1 style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "28px",
            fontWeight: "700",
            color: "var(--dark)",
            lineHeight: "1.3",
            marginBottom: "8px",
          }}>
            Welcome Back
          </h1>
          <p style={{
            fontFamily: "var(--font-inter)",
            fontSize: "14px",
            color: "var(--muted)",
            lineHeight: "1.6",
          }}>
            Sign in to continue your beauty journey
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}>

          {/* Email */}
          <div>
            <label style={{
              fontFamily: "var(--font-inter)",
              fontSize: "11px",
              fontWeight: "600",
              color: "var(--muted2)",
              letterSpacing: "1px",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "8px",
            }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              style={{
                width: "100%",
                padding: "13px 18px",
                fontFamily: "var(--font-inter)",
                fontSize: "14px",
                color: "var(--dark)",
                background: "rgba(255,255,255,0.8)",
                border: "1.5px solid var(--beige)",
                borderRadius: "12px",
                outline: "none",
                transition: "all 0.2s",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "var(--caramel)"
                e.target.style.background = "white"
                e.target.style.boxShadow = "0 0 0 4px rgba(196,154,108,0.12)"
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "var(--beige)"
                e.target.style.background = "rgba(255,255,255,0.8)"
                e.target.style.boxShadow = "none"
              }}
            />
          </div>

          {/* Password */}
          <div>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "8px",
            }}>
              <label style={{
                fontFamily: "var(--font-inter)",
                fontSize: "11px",
                fontWeight: "600",
                color: "var(--muted2)",
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}>
                Password
              </label>
              <Link href="/forgot-password" style={{
                fontFamily: "var(--font-inter)",
                fontSize: "12px",
                color: "var(--caramel)",
                textDecoration: "none",
                fontWeight: "500",
              }}>
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              style={{
                width: "100%",
                padding: "13px 18px",
                fontFamily: "var(--font-inter)",
                fontSize: "14px",
                color: "var(--dark)",
                background: "rgba(255,255,255,0.8)",
                border: "1.5px solid var(--beige)",
                borderRadius: "12px",
                outline: "none",
                transition: "all 0.2s",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "var(--caramel)"
                e.target.style.background = "white"
                e.target.style.boxShadow = "0 0 0 4px rgba(196,154,108,0.12)"
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "var(--beige)"
                e.target.style.background = "rgba(255,255,255,0.8)"
                e.target.style.boxShadow = "none"
              }}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              background: loading ? "var(--beige2)" : "var(--brown)",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontFamily: "var(--font-inter)",
              fontSize: "14px",
              fontWeight: "600",
              cursor: loading ? "not-allowed" : "pointer",
              letterSpacing: "0.5px",
              transition: "all 0.3s ease",
              boxShadow: loading ? "none" : "0 6px 20px rgba(107,66,38,0.35)",
              marginTop: "4px",
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.background = "var(--brown2)"
                e.currentTarget.style.transform = "translateY(-1px)"
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(107,66,38,0.4)"
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.background = "var(--brown)"
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(107,66,38,0.35)"
              }
            }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {/* Divider */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}>
            <div style={{ flex: 1, height: "1px", background: "var(--beige)" }} />
            <span style={{
              fontFamily: "var(--font-inter)",
              fontSize: "12px",
              color: "var(--muted)",
            }}>
              or continue with
            </span>
            <div style={{ flex: 1, height: "1px", background: "var(--beige)" }} />
          </div>

          {/* Google */}
          <button
            type="button"
            style={{
              width: "100%",
              padding: "12px",
              background: "rgba(255,255,255,0.8)",
              color: "var(--dark)",
              border: "1.5px solid var(--beige)",
              borderRadius: "12px",
              fontFamily: "var(--font-inter)",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--caramel)"
              e.currentTarget.style.background = "white"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--beige)"
              e.currentTarget.style.background = "rgba(255,255,255,0.8)"
            }}
          >
            <span style={{
              fontSize: "16px",
              fontWeight: "700",
              color: "#4285F4",
              fontFamily: "Arial",
            }}>G</span>
            Continue with Google
          </button>

        </form>

        {/* Sign up link */}
        <p style={{
          fontFamily: "var(--font-inter)",
          fontSize: "13px",
          color: "var(--muted)",
          textAlign: "center",
          marginTop: "28px",
        }}>
          Don't have an account?{" "}
          <Link href="/signup" style={{
            color: "var(--caramel2)",
            fontWeight: "600",
            textDecoration: "none",
          }}>
            Create one free ✦
          </Link>
        </p>

      </div>

      {/* Bottom quote */}
      <div style={{
        position: "fixed",
        bottom: "32px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 2,
        textAlign: "center",
      }}>
        <p style={{
          fontFamily: "var(--font-playfair)",
          fontSize: "14px",
          fontStyle: "italic",
          color: "rgba(255,255,255,0.55)",
          letterSpacing: "0.3px",
        }}>
          "Beauty begins the moment you decide to be yourself."
        </p>
      </div>

    </main>
  )
}