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
        <div className="dev-games-container max-w-sm sm:max-w-md w-full space-y-6 sm:space-y-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-3">
              <svg className="w-12 h-12 sm:w-16 sm:h-16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 18C13.1046 18 14 17.1046 14 16C14 14.8954 13.1046 14 12 14C10.8954 14 10 14.8954 10 16C10 17.1046 10.8954 18 12 18Z"
                  fill="url(#dev-gradient)"
                />
                <path
                  d="M7.05 13.05C8.36 11.74 10.14 11 12 11C13.86 11 15.64 11.74 16.95 13.05L15.54 14.46C14.59 13.51 13.36 13 12 13C10.64 13 9.41 13.51 8.46 14.46L7.05 13.05Z"
                  fill="url(#dev-gradient)"
                />
                <path
                  d="M3.51 9.51C5.78 7.24 8.79 6 12 6C15.21 6 18.22 7.24 20.49 9.51L19.08 10.92C17.17 9.01 14.68 8 12 8C9.32 8 6.83 9.01 4.92 10.92L3.51 9.51Z"
                  fill="url(#dev-gradient)"
                />
                <defs>
                  <linearGradient id="dev-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#11b0bd" />
                    <stop offset="50%" stopColor="#117e87" />
                    <stop offset="100%" stopColor="#11b0bd" />
                  </linearGradient>
                </defs>
              </svg>
              <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "#117e87" }}>DEVELOPER GAMES</h1>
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

          {/* Join Button */}
          <a
            href="#"
            className="dev-button w-full py-4 px-6 text-lg font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span className="text-2xl">⚡</span>
            <span>START GAMING</span>
          </a>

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
            <div className="dev-feature">
              <span className="text-lg">🚀</span>
              <span>Master New Technologies</span>
            </div>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p style={{ color: "#117e87" }} className="text-sm">
              Already have an account?{" "}
              <a href="/login" className="font-medium transition-colors" style={{ color: "#11b0bd" }}>
                Log in
              </a>
            </p>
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
