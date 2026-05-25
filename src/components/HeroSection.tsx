import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

const DURATION = 5500

const slides = [
    {
        image: "https://www.byd.com/material/byd-site/mx/-new-homepage/main-banners/u9-homepage-banner-pc.jpg",
        eyebrow: "Performance",
        model: "YANGWANG U9",
        tagline: "Fastest Electric Vehicle on Earth",
        cta: "Explore",
        link: "/models/yangwang-u9"
    },
    {
        image: "https://www.byd.com/material/byd-site/america-public/new-homepage/kv-banner/%E7%BD%91%E9%A1%B5banner%E6%94%B9%E7%89%8820250625pc.jpg",
        eyebrow: "Electric Luxury",
        model: "BYD HAN",
        tagline: "Redefining the Electric Sedan",
        cta: "Discover",
        link: "/models/han"
    },
]

export default function HeroSlider() {
    const [current, setCurrent] = useState(0)
    const [progress, setProgress] = useState(0)
    const [textKey, setTextKey] = useState(0)
    const rafRef = useRef<number | null>(null)
    const pausedRef = useRef(false)
    const pauseAccumRef = useRef(0)
    const pauseStartRef = useRef<number | null>(null)
    const startTimeRef = useRef(Date.now())
    const navigate = useNavigate()

    useEffect(() => {
        const id = "byd-hero-kf"
        if (!document.getElementById(id)) {
            const s = document.createElement("style")
            s.id = id
            s.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@200;300&family=Barlow:wght@300;400&family=Barlow+Condensed:wght@300;400;500&display=swap');
        @keyframes bydFadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes bydKenBurns {
          from { transform: scale(1.0) translate(0, 0); }
          to   { transform: scale(1.08) translate(-1%, -0.5%); }
        }
      `
            document.head.appendChild(s)
        }
    }, [])

    useEffect(() => {
        setTextKey((k) => k + 1)
        setProgress(0)
        pauseAccumRef.current = 0
        pauseStartRef.current = null
        startTimeRef.current = Date.now()

        const tick = () => {
            if (pausedRef.current) {
                if (pauseStartRef.current === null) pauseStartRef.current = Date.now()
            } else {
                if (pauseStartRef.current !== null) {
                    pauseAccumRef.current += Date.now() - pauseStartRef.current
                    pauseStartRef.current = null
                }
            }

            const elapsed = Date.now() - startTimeRef.current - pauseAccumRef.current
            const p = Math.min(elapsed / DURATION, 1)
            setProgress(p)

            if (p < 1) {
                rafRef.current = requestAnimationFrame(tick)
            } else {
                setCurrent((c) => (c + 1) % slides.length)
            }
        }

        rafRef.current = requestAnimationFrame(tick)
        return () => {
            if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
        }
    }, [current])

    const goTo = (idx: number) => {
        if (idx === current) return
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
        setCurrent(idx)
    }

    const slide = slides[current]

    const fadeUp = (delay: string): React.CSSProperties => ({
        animationName: "bydFadeUp",
        animationDuration: "0.65s",
        animationTimingFunction: "ease",
        animationFillMode: "both",
        animationDelay: delay,
    })

    return (
        <div
            style={{ position: "relative", width: "100%", height: "90vh", minHeight: 520, overflow: "hidden", background: "#080808", fontFamily: "'Barlow', sans-serif", userSelect: "none" }}
            onMouseEnter={() => { pausedRef.current = true }}
            onMouseLeave={() => { pausedRef.current = false }}
        >
            {/* Images */}
            {slides.map((s, i) => (
                <div
                    key={i}
                    style={{ position: "absolute", inset: 0, opacity: i === current ? 1 : 0, transition: "opacity 1.1s cubic-bezier(0.4,0,0.2,1)" }}
                >
                    <img
                        key={i === current ? `a-${current}` : `b-${i}`}
                        src={s.image}
                        alt={s.model}
                        style={{
                            width: "100%", height: "100%", objectFit: "cover", display: "block",
                            ...(i === current ? { animationName: "bydKenBurns", animationDuration: `${DURATION / 1000 + 2}s`, animationTimingFunction: "ease-out", animationFillMode: "both" } : {}),
                        }}
                    />
                </div>
            ))}

            {/* Overlays */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.04) 100%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "45%", background: "linear-gradient(to top, rgba(0,0,0,0.62), transparent)", pointerEvents: "none" }} />

            {/* Text */}
            <div key={textKey} style={{ position: "absolute", bottom: "20%", left: "7%", color: "#fff", maxWidth: 560 }}>
                <p style={{ ...fadeUp("0s"), fontFamily: "'Barlow Condensed', sans-serif", fontSize: 10, letterSpacing: 6, textTransform: "uppercase", color: "rgba(255,255,255,0.52)", margin: "0 0 16px", display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ display: "block", width: 28, height: 1, background: "rgba(255,255,255,0.4)", flexShrink: 0 }} />
                    {slide.eyebrow}
                </p>
                <h1 style={{ ...fadeUp("0.13s"), fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(44px, 6vw, 80px)", fontWeight: 200, letterSpacing: 5, textTransform: "uppercase", lineHeight: 0.92, margin: "0 0 18px" }}>
                    {slide.model}
                </h1>
                <p style={{ ...fadeUp("0.26s"), fontWeight: 300, fontSize: "clamp(13px, 1.4vw, 16px)", letterSpacing: 0.5, color: "rgba(255,255,255,0.68)", margin: "0 0 36px", lineHeight: 1.55 }}>
                    {slide.tagline}
                </p>
                <button
                    style={{ ...fadeUp("0.38s"), fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#fff", background: "transparent", border: "1px solid rgba(255,255,255,0.55)", padding: "13px 32px", cursor: "pointer", transition: "background 0.22s, border-color 0.22s, color 0.22s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#000"; e.currentTarget.style.borderColor = "#fff" }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.55)" }}
                    onClick={() => navigate(slide.link)}
                >
                    {slide.cta} →
                </button>
            </div>

            {/* Counter */}
            <div style={{ position: "absolute", right: "7%", bottom: "calc(9% + 52px)", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 300, color: "rgba(255,255,255,0.4)", fontSize: 11, letterSpacing: 3 }}>
                <span style={{ color: "#fff", fontSize: 18, verticalAlign: "middle" }}>{String(current + 1).padStart(2, "0")}</span>
                <span style={{ margin: "0 7px", opacity: 0.35 }}>/</span>
                {String(slides.length).padStart(2, "0")}
            </div>

            {/* Segment labels */}
            <div style={{ position: "absolute", bottom: "9%", left: "7%", right: "7%", display: "flex", gap: 10, paddingBottom: 14 }}>
                {slides.map((s, i) => (
                    <div
                        key={i}
                        onClick={() => goTo(i)}
                        style={{ flex: 1, fontFamily: "'Barlow Condensed', sans-serif", fontSize: 8, letterSpacing: 2.5, textTransform: "uppercase", color: i === current ? "rgba(255,255,255,0.72)" : "rgba(255,255,255,0.28)", transition: "color 0.3s", cursor: "pointer", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}
                    >
                        {s.model}
                    </div>
                ))}
            </div>

            {/* Progress bars */}
            <div style={{ position: "absolute", bottom: "9%", left: "7%", right: "7%", display: "flex", gap: 10 }}>
                {slides.map((_, i) => (
                    <div
                        key={i}
                        onClick={() => goTo(i)}
                        style={{ flex: 1, height: 1.5, background: "rgba(255,255,255,0.18)", cursor: "pointer", position: "relative", overflow: "hidden" }}
                    >
                        <div style={{
                            position: "absolute", inset: 0, background: "#fff", transformOrigin: "left",
                            transform: `scaleX(${i < current ? 1 : i === current ? progress : 0})`,
                            transition: i === current ? "none" : "transform 0.35s ease",
                        }} />
                    </div>
                ))}
            </div>

            {/* Nav arrows */}
            {(["prev", "next"] as const).map((dir) => (
                <button
                    key={dir}
                    onClick={() => goTo(dir === "prev" ? (current - 1 + slides.length) % slides.length : (current + 1) % slides.length)}
                    style={{ position: "absolute", top: "50%", transform: "translateY(-50%)", [dir === "prev" ? "left" : "right"]: "2%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.18)", color: "#fff", width: 46, height: 46, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, cursor: "pointer", transition: "background 0.2s, border-color 0.2s", fontFamily: "inherit" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.16)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.45)" }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)" }}
                >
                    {dir === "prev" ? "←" : "→"}
                </button>
            ))}
        </div>
    )
}