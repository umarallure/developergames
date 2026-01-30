"use client"

import { useEffect, useState, useRef } from "react"

// Matrix Rain Animation Component adapted for Developer Games colors
const MatrixRain = () => {
  useEffect(() => {
    const canvas = document.getElementById("matrix-canvas") as HTMLCanvasElement
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const matrix = "DEVGAMESCODINGLEVELSCORE123456789@#$%^&*()*&^%+-/~{[|`]}"
    const matrixArray = matrix.split("")
    const fontSize = 10

    let columns = Math.floor(window.innerWidth / fontSize)
    let drops: number[] = []

    const initCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      columns = Math.floor(canvas.width / fontSize)
      drops = []
      for (let x = 0; x < columns; x++) {
        drops[x] = Math.random() * -100
      }
    }

    initCanvas()

    const draw = () => {
      ctx.fillStyle = "rgba(255, 255, 255, 0.04)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = "#11b0bd" // Light Blue accent
      ctx.font = fontSize + "px monospace"

      const logoArea = {
        x: canvas.width / 2 - 360,
        y: Math.max(20, canvas.height * 0.12),
        width: 720,
        height: Math.max(280, canvas.height * 0.45),
      }

      for (let i = 0; i < drops.length; i++) {
        const x = i * fontSize
        const y = drops[i] * fontSize

        if (
          x >= logoArea.x &&
          x <= logoArea.x + logoArea.width &&
          y >= logoArea.y &&
          y <= logoArea.y + logoArea.height
        ) {
          drops[i]++
          continue
        }

        const text = matrixArray[Math.floor(Math.random() * matrixArray.length)]
        ctx.fillText(text, x, y)

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }
    }

    const interval = setInterval(draw, 35)

    const handleResize = () => {
      initCanvas()
    }

    window.addEventListener("resize", handleResize)

    return () => {
      clearInterval(interval)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <canvas
      id="matrix-canvas"
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{ background: "transparent" }}
    />
  )
}

export default function DeveloperGamesPage() {
  const [showForm, setShowForm] = useState(false)
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [startedTask, setStartedTask] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null
    setCvFile(f)
  }

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // basic validation
    const chosen = cvFile ?? fileInputRef.current?.files?.[0]
    if (!chosen) return alert('Please attach your CV (PDF/DOC)')

    // simulate upload + ready state (prototype only)
    setSubmitted(false)
    setTimeout(() => setSubmitted(true), 700)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <MatrixRain />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-start justify-center pt-8 pb-6 px-4 sm:pt-12 sm:pb-8 sm:px-6 lg:px-8">
        <div className="dev-games-container max-w-sm sm:max-w-md w-full space-y-6 sm:space-y-8">
          {/* Logo */}
          <div className="logo-wrapper w-full flex justify-center -mt-10 sm:-mt-6 mb-2 sm:mb-4">
            <picture className="block">
              {/* prefer raster (PNG) if present, fall back to SVG */}
              <source srcSet="/unlimited-insurance-logo.png" type="image/png" />
              <img
                src="/unlimited-insurance-logo.svg"
                alt="Unlimited Insurance logo"
                className="w-24 h-24 sm:w-36 sm:h-36 object-contain"
              />
            </picture>
          </div>

          {/* Welcome Message */}
          <div className="dev-subtitle">
            <p className="font-mono text-xs sm:text-sm mb-2 flex items-center justify-center gap-2" style={{ color: "#11b0bd" }}>
              <span style={{ color: "#117e87" }}>&gt;</span>
              <span>ACCEPT THE CHALLENGE — GET A CHANCE TO BE HIRED INTERNATIONALLY</span>
            </p>
            <p className="font-mono text-xl sm:text-2xl font-bold text-center" style={{ color: "#117e87" }}>
              GET HIRED AT AN INTERNATIONAL COMPANY
            </p>
          </div>

          {/* Application CTA — in-page (no new route) */}
          <button
            type="button"
            onClick={() => setShowForm(s => !s)}
            aria-expanded={showForm}
            className="dev-button w-full py-4 px-6 text-lg font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-3"
          >
            <span className="text-2xl">📨</span>
            <span>{showForm ? 'Close' : 'SUBMIT CV & APPLY'}</span>
          </button>

          {showForm && (
            <div className="apply-form mt-4">
              <form onSubmit={handleApplySubmit} className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <label className="flex-1">
                    <span className="sr-only">Full name</span>
                    <input name="name" placeholder="Full name (optional)" className="w-full rounded-md border px-3 py-2" />
                  </label>
                  <label className="flex-1">
                    <span className="sr-only">Email</span>
                    <input name="email" type="email" placeholder="Email" className="w-full rounded-md border px-3 py-2" required />
                  </label>
                </div>

                <label className="block">
                  <div className="text-sm text-gray-600 mb-1">Upload CV (PDF/DOC)</div>
                  <input
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.txt"
                    type="file"
                    className="file-input w-full"
                    required
                  />
                </label>

                <div className="flex gap-3">
                  <button type="submit" className="dev-button flex-1 py-3">Upload & Begin Challenge</button>
                  <button type="button" onClick={() => { setShowForm(false); setCvFile(null); }} className="py-3 px-4 rounded-md border">Cancel</button>
                </div>
              </form>

              {submitted && !startedTask && (
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600">CV uploaded — ready for a short technical task.</p>
                  <button onClick={() => setStartedTask(true)} className="dev-button mt-3 py-3 px-6">Start challenge</button>
                </div>
              )}

              {startedTask && (
                <div className="challenge-box mt-4 p-4 rounded-md border bg-white/60">
                  <h3 className="font-semibold">Quick task — 10 minutes</h3>
                  <p className="text-sm text-gray-600 mt-2">Write a function that returns the top N most frequent words from a string (ignore case, punctuation).</p>
                  <textarea placeholder="Paste your solution or notes here..." className="w-full mt-3 p-3 rounded-md border h-32" />
                  <div className="flex gap-3 mt-3">
                    <button className="dev-button">Submit solution</button>
                    <button className="py-2 px-4 rounded-md border" onClick={() => setStartedTask(false)}>Close</button>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">This is an in-page demo — submissions are not sent anywhere in this prototype.</p>
                </div>
              )}
            </div>
          )} 

          {/* Features */}
          <div className="space-y-3">
            <div className="dev-feature">
              <span className="text-lg">🎮</span>
              <span className="flex-1 text-center">Interactive Code Challenges</span>
            </div>
            <div className="dev-feature">
              <span className="text-lg">🏆</span>
              <span className="flex-1 text-center">Real-time Leaderboards</span>
            </div>
          </div>

          
          
        </div>
      </div>

      {/* Styles (cleaned) */}
      <style>{`
        .dev-games-container {
          background: rgba(255, 255, 255, 0.95);
          border: 2px solid #11b0bd;
          border-radius: 15px;
          padding: 1.25rem;
          max-width: 920px;
          width: 100%;
          box-shadow: 0 0 30px rgba(17,176,189,0.35), inset 0 0 20px rgba(255,255,255,0.45);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          position: relative;
          overflow: hidden;
        }

        /* tighten spacing around logo */
        .logo-wrapper { margin-top: 0.25rem; margin-bottom: 0.5rem; }

        .dev-subtitle {
          border: 2px solid #117e87;
          background: rgba(17,176,189,0.08);
          padding: 1rem;
          border-radius: 8px;
          margin: 0.6rem 0;
        }

        .dev-button { box-shadow: 0 0 20px rgba(17,176,189,0.6), 0 0 40px rgba(17,126,135,0.35), inset 0 0 20px rgba(255,255,255,0.2); }

        .apply-form .file-input { background: rgba(255,255,255,0.9); border-radius: 8px; padding: 0.35rem 0.5rem; border: 1px solid rgba(17,176,189,0.12); }
        .apply-form input[type="text"], .apply-form input[type="email"], .apply-form textarea { background: rgba(255,255,255,0.9); }
        .challenge-box { background: rgba(255,255,255,0.85); border: 1px solid rgba(17,176,189,0.12); }

        .dev-feature { display:flex; align-items:center; gap:1rem; padding:1rem; border-radius:8px; background: rgba(17,176,189,0.06); border:1px solid rgba(17,176,189,0.22); }
        .dev-feature:hover { transform: translateX(4px); border-color: #11b0bd; background: rgba(17,176,189,0.12); }

        /* responsive adjustments */
        @media (min-width: 640px) {
          .dev-games-container { padding: 2rem; }
        }

        /* scrollbar */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(135deg,#11b0bd,#117e87); border-radius:4px; }
      `}</style>
    </div>
  )
}
