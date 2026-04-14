"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function SignupPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "customer",
  })
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSignup = async (e) => {
  e.preventDefault()

  if (form.password !== form.confirmPassword) {
    alert("Passwords do not match!")
    return
  }

  setLoading(true)

  try {
    const { signupUser } = await import("@/lib/api")
    const result = await signupUser({
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role,
    })

    if (result.token) {
      localStorage.setItem("token", result.token)
      localStorage.setItem("user", JSON.stringify(result.user))
      router.push("/")
    } else {
      alert(result.message || "Something went wrong")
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

      {/* Full screen background */}
      <div style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1920&q=90')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }} />

      {/* Overlay */}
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
        maxWidth: "460px",
        background: "rgba(253,250,246,0.92)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRadius: "28px",
        padding: "44px 44px",
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow: "0 24px 80px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.15)",
        maxHeight: "90vh",
        overflowY: "auto",
      }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <span style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "26px",
              fontWeight: "700",
              color: "var(--brown)",
            }}>
              Glam<span style={{ color: "var(--caramel)" }}>Nest</span>
            </span>
          </Link>
          <div style={{
            width: "40px",
            height: "2px",
            background: "var(--caramel)",
            margin: "10px auto 0",
            borderRadius: "2px",
          }} />
        </div>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <h1 style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "26px",
            fontWeight: "700",
            color: "var(--dark)",
            lineHeight: "1.3",
            marginBottom: "8px",
          }}>
            Create your{" "}
            <span style={{
              fontStyle: "italic",
              fontWeight: "400",
              color: "var(--caramel)",
            }}>
              free account
            </span>
          </h1>
          <p style={{
            fontFamily: "var(--font-inter)",
            fontSize: "13px",
            color: "var(--muted)",
            lineHeight: "1.6",
          }}>
            Join thousands of women discovering their perfect beauty experience
          </p>
        </div>

        {/* Role selector */}
        <div style={{
          display: "flex",
          gap: "10px",
          marginBottom: "24px",
        }}>
          {[
            { value: "customer", label: "👸 Customer" },
            { value: "business", label: "💼 Business" },
          ].map((r) => (
            <button
              key={r.value}
              type="button"
              onClick={() => setForm({ ...form, role: r.value })}
              style={{
                flex: 1,
                padding: "11px",
                background: form.role === r.value ? "var(--brown)" : "rgba(255,255,255,0.8)",
                color: form.role === r.value ? "white" : "var(--muted)",
                border: form.role === r.value
                  ? "1.5px solid var(--brown)"
                  : "1.5px solid var(--beige)",
                borderRadius: "12px",
                fontFamily: "var(--font-inter)",
                fontSize: "13px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
            >
              {r.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSignup} style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}>

          {/* Name */}
          <div>
            <label style={{
              fontFamily: "var(--font-inter)",
              fontSize: "11px",
              fontWeight: "600",
              color: "var(--muted2)",
              letterSpacing: "1px",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "7px",
            }}>
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              required
              style={{
                width: "100%",
                padding: "12px 16px",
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
              marginBottom: "7px",
            }}>
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              style={{
                width: "100%",
                padding: "12px 16px",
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
            <label style={{
              fontFamily: "var(--font-inter)",
              fontSize: "11px",
              fontWeight: "600",
              color: "var(--muted2)",
              letterSpacing: "1px",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "7px",
            }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              required
              style={{
                width: "100%",
                padding: "12px 16px",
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

          {/* Confirm Password */}
          <div>
            <label style={{
              fontFamily: "var(--font-inter)",
              fontSize: "11px",
              fontWeight: "600",
              color: "var(--muted2)",
              letterSpacing: "1px",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "7px",
            }}>
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Repeat your password"
              required
              style={{
                width: "100%",
                padding: "12px 16px",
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

          {/* Terms */}
          <p style={{
            fontFamily: "var(--font-inter)",
            fontSize: "12px",
            color: "var(--muted)",
            lineHeight: "1.7",
          }}>
            By creating an account you agree to our{" "}
            <Link href="/terms" style={{
              color: "var(--caramel)",
              textDecoration: "none",
              fontWeight: "500",
            }}>
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" style={{
              color: "var(--caramel)",
              textDecoration: "none",
              fontWeight: "500",
            }}>
              Privacy Policy
            </Link>.
          </p>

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
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.background = "var(--brown2)"
                e.currentTarget.style.transform = "translateY(-1px)"
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.background = "var(--brown)"
                e.currentTarget.style.transform = "translateY(0)"
              }
            }}
          >
            {loading ? "Creating account..." : "Create My Account ✦"}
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
              or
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

        {/* Login link */}
        <p style={{
          fontFamily: "var(--font-inter)",
          fontSize: "13px",
          color: "var(--muted)",
          textAlign: "center",
          marginTop: "24px",
        }}>
          Already have an account?{" "}
          <Link href="/login" style={{
            color: "var(--caramel2)",
            fontWeight: "600",
            textDecoration: "none",
          }}>
            Sign in here
          </Link>
        </p>

      </div>

      {/* Bottom quote */}
      <div style={{
        position: "fixed",
        bottom: "28px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 2,
        textAlign: "center",
        whiteSpace: "nowrap",
      }}>
        <p style={{
          fontFamily: "var(--font-playfair)",
          fontSize: "13px",
          fontStyle: "italic",
          color: "rgba(255,255,255,0.5)",
        }}>
          "Every woman deserves to feel beautiful, every single day."
        </p>
      </div>

    </main>
  )
}