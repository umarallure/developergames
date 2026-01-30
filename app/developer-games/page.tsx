"use client"

import { useEffect } from "react"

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
        x: canvas.width / 2 - 250,
        y: canvas.height / 2 - 200,
        width: 500,
        height: 400,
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
  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: "#ffffff" }}>
      <MatrixRain />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center py-4 px-4 sm:py-12 sm:px-6 lg:px-8">
          <div className="dev-games-container max-w-lg sm:max-w-2xl w-full space-y-6 sm:space-y-8">
          {/* Logo */}
          <div className="flex flex-col items-center mb-6 gap-3">
            <img
              src="/unlimited-insurance-logo.svg"
              alt="Unlimited Insurance — Project as Developer"
              className="w-24 h-24 sm:w-32 sm:h-32 object-contain"
            />

            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "#117e87" }}>PROJECT AS DEVELOPER</h1>
              <p className="text-sm font-medium mt-1" style={{ color: "#11b0bd" }}>by Unlimited Insurance</p>
            </div>
          </div>

          {/* Welcome Message */}
          <div className="dev-subtitle">
            <p className="font-mono text-xs sm:text-sm mb-2 flex items-center justify-center gap-2" style={{ color: "#11b0bd" }}>
              <span style={{ color: "#117e87" }}>&gt;</span>
              <span>LEVEL UP YOUR CODING SKILLS</span>
            </p>
            <p className="font-mono text-xl sm:text-2xl font-bold text-center" style={{ color: "#117e87" }}>
              CHALLENGE ACCEPTED
            </p>
          </div>

          {/* Apply CTA */}
          <p className="text-center text-sm text-gray-600 max-w-prose mx-auto">Connect with companies worldwide — submit your CV, complete a short technical task, and get considered for international placement.</p>

          <a
            href="/apply"
            className="dev-button w-full py-4 px-6 text-lg font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-3"
          >
            <span className="text-2xl">📨</span>
            <span>SUBMIT CV & APPLY</span>
          </a>

          <p className="text-center text-xs text-gray-400 mt-2">(No account required — you'll be guided through a CV upload + challenge)</p>

          {/* Features */}
          <div className="space-y-3">
            <div className="dev-feature">
              <span className="text-lg">�</span>
              <span>Global developer network — connect with employers</span>
            </div>
            <div className="dev-feature">
              <span className="text-lg">🧩</span>
              <span>Hiring tasks: submit CV + solve a real-world challenge</span>
            </div>
            <div className="dev-feature">
              <span className="text-lg">✈️</span>
              <span>Placement opportunities at international companies</span>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .dev-games-container {
          background: rgba(255, 255, 255, 0.95);
          max-width: 920px;
          width: 100%;
          border: 2px solid;
          border-color: #11b0bd;
          border-radius: 15px;
          padding: 2rem;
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
