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
      style={{ background: "#ffffff" }}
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
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: "#ffffff" }}>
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
              <span>Interactive Code Challenges</span>
            </div>
            <div className="dev-feature">
              <span className="text-lg">🏆</span>
              <span>Real-time Leaderboards</span>
            </div>
          </div>

          
          
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .dev-games-container {
          background: rgba(255, 255, 255, 0.95);
          border: 2px solid;
          border-color: #11b0bd;
          border-radius: 15px;
          padding: 1.25rem; /* tightened to remove excess white space */

          /* apply form */
          --form-bg: rgba(255,255,255,0.9);
        }

        .logo-wrapper { /* ensure logo sits close to top of card */
          margin-top: 0.25rem;
          margin-bottom: 0.5rem;
        }

        .apply-form .file-input {
          background: var(--form-bg);
          border-radius: 8px;
          padding: 0.35rem 0.5rem;
          border: 1px solid rgba(17,176,189,0.12);
        }

        .apply-form input[type="text"],
        .apply-form input[type="email"],
        .apply-form textarea {
          background: var(--form-bg);
        }

        .challenge-box {
          background: rgba(255,255,255,0.85);
          border: 1px solid rgba(17,176,189,0.12);
        }

        .dev-subtitle {
          border: 2px solid;
          border-color: #117e87;
          background: rgba(17, 176, 189, 0.08);
          padding: 1rem; /* slightly reduced */
          border-radius: 8px;
          margin: 0.6rem 0; /* tightened */
        }

        @media (min-width: 640px) {
          .dev-games-container {
            padding: 2rem; /* restore more breathing room on larger screens */
          }
        }
          box-shadow: 
            0 0 30px rgba(17, 176, 189, 0.4),
            0 0 60px rgba(17, 126, 135, 0.2),
            inset 0 0 30px rgba(17, 176, 189, 0.1);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          position: relative;
          overflow: hidden;
        }

        @media (min-width: 640px) {
          .dev-games-container {
            padding: 3rem;
          }
        }

        .dev-games-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, transparent 30%, rgba(17, 176, 189, 0.1) 50%, transparent 70%);
          pointer-events: none;
        }

        .dev-subtitle {
          border: 2px solid;
          border-color: #117e87;
          background: rgba(17, 176, 189, 0.1);
          padding: 1.5rem;
          border-radius: 8px;
          margin: 1rem 0;
        }

        .dev-button {
          background: linear-gradient(135deg, #11b0bd, #117e87);
          border: 2px solid #117e87;
          color: #ffffff;
          font-weight: 900;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
          box-shadow: 
            0 0 20px rgba(17, 176, 189, 0.6),
            0 0 40px rgba(17, 126, 135, 0.4),
            inset 0 0 20px rgba(255, 255, 255, 0.2);
          position: relative;
          overflow: hidden;
        }

        .dev-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
          transition: left 0.5s;
        }

        .dev-button:hover::before {
          left: 100%;
        }

        .dev-button:hover {
          transform: translateY(-2px);
          box-shadow: 
            0 5px 30px rgba(17, 176, 189, 0.8),
            0 5px 50px rgba(17, 126, 135, 0.6),
            inset 0 0 25px rgba(255, 255, 255, 0.3);
        }

        .dev-feature {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border-radius: 8px;
          background: rgba(17, 176, 189, 0.08);
          border: 1px solid rgba(17, 176, 189, 0.3);
          color: #117e87;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .dev-feature:hover {
          background: rgba(17, 176, 189, 0.15);
          border-color: #11b0bd;
          transform: translateX(4px);
        }

        /* Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #ffffff;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #11b0bd, #117e87);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #0f9ba8, #0f6f78);
        }
      `}</style>
    </div>
  )
}
