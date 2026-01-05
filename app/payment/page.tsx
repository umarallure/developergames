"use client"

import { useEffect } from "react"

// Matrix Rain Animation Component
const MatrixRain = () => {
  useEffect(() => {
    const canvas = document.getElementById("matrix-canvas") as HTMLCanvasElement
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const matrix = "WIFIWORKSDIGITALFREEDOM123456789@#$%^&*()*&^%+-/~{[|`]}"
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
      ctx.fillStyle = "rgba(0, 0, 0, 0.04)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = "#A855F7"
      ctx.font = fontSize + "px monospace"

      const logoArea = {
        x: canvas.width / 2 - 250,
        y: canvas.height / 2 - 300,
        width: 500,
        height: 600,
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
      style={{ background: "black" }}
    />
  )
}

export default function PaymentPage() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      <MatrixRain />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center py-4 px-4 sm:py-12 sm:px-6 lg:px-8">
        <div className="payment-container max-w-sm sm:max-w-md w-full space-y-6 sm:space-y-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-3">
              <svg className="w-12 h-12 sm:w-16 sm:h-16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 18C13.1046 18 14 17.1046 14 16C14 14.8954 13.1046 14 12 14C10.8954 14 10 14.8954 10 16C10 17.1046 10.8954 18 12 18Z"
                  fill="url(#wifi-gradient)"
                />
                <path
                  d="M7.05 13.05C8.36 11.74 10.14 11 12 11C13.86 11 15.64 11.74 16.95 13.05L15.54 14.46C14.59 13.51 13.36 13 12 13C10.64 13 9.41 13.51 8.46 14.46L7.05 13.05Z"
                  fill="url(#wifi-gradient)"
                />
                <path
                  d="M3.51 9.51C5.78 7.24 8.79 6 12 6C15.21 6 18.22 7.24 20.49 9.51L19.08 10.92C17.17 9.01 14.68 8 12 8C9.32 8 6.83 9.01 4.92 10.92L3.51 9.51Z"
                  fill="url(#wifi-gradient)"
                />
                <defs>
                  <linearGradient id="wifi-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="50%" stopColor="#EC4899" />
                    <stop offset="100%" stopColor="#F472B6" />
                  </linearGradient>
                </defs>
              </svg>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">WIFI WORKS</h1>
            </div>
          </div>

          {/* Subscription Header */}
          <div className="subscription-header">
            <p className="text-purple-300 font-mono text-xs sm:text-sm mb-2 flex items-center justify-center gap-2">
              <span className="text-purple-400">&gt;</span>
              <span>SUBSCRIPTION PAYMENT</span>
            </p>
            <p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-pink-300 font-mono text-3xl sm:text-4xl font-bold text-center">
              $49/month
            </p>
          </div>

          {/* Payment Form */}
          <form className="space-y-5 sm:space-y-6">
            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-purple-300 text-sm font-mono mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your.email@example.com"
                className="payment-input w-full px-4 py-3 rounded-lg bg-black/50 border border-purple-500/50 text-white placeholder-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400/30 transition-all font-mono text-sm"
                required
              />
            </div>

            {/* Card Number */}
            <div>
              <label htmlFor="cardNumber" className="block text-purple-300 text-sm font-mono mb-2">
                Card number
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  placeholder="1234 1234 1234 1234"
                  maxLength={19}
                  className="payment-input w-full px-4 py-3 rounded-lg bg-black/50 border border-purple-500/50 text-white placeholder-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400/30 transition-all font-mono text-sm pr-20"
                  required
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2">
                  <svg className="w-8 h-6" viewBox="0 0 32 20" fill="none">
                    <rect width="32" height="20" rx="3" fill="#EB001B" />
                    <rect x="12" width="8" height="20" fill="#F79E1B" />
                    <circle cx="12" cy="10" r="8" fill="#FF5F00" />
                  </svg>
                  <svg className="w-8 h-6" viewBox="0 0 32 20" fill="none">
                    <rect width="32" height="20" rx="3" fill="#1434CB" />
                    <text x="16" y="14" fontSize="8" fill="white" textAnchor="middle" fontWeight="bold">
                      VISA
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expiration Date and CVV */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="expiration" className="block text-purple-300 text-sm font-mono mb-2">
                  Expiration date
                </label>
                <input
                  type="text"
                  id="expiration"
                  name="expiration"
                  placeholder="MM / YY"
                  maxLength={7}
                  className="payment-input w-full px-4 py-3 rounded-lg bg-black/50 border border-purple-500/50 text-white placeholder-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400/30 transition-all font-mono text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="cvv" className="block text-purple-300 text-sm font-mono mb-2">
                  Security code
                </label>
                <input
                  type="text"
                  id="cvv"
                  name="cvv"
                  placeholder="CVV"
                  maxLength={4}
                  className="payment-input w-full px-4 py-3 rounded-lg bg-black/50 border border-purple-500/50 text-white placeholder-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400/30 transition-all font-mono text-sm"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="payment-button w-full py-4 px-6 text-lg font-bold rounded-lg transition-all duration-300"
            >
              COMPLETE PAYMENT
            </button>
          </form>

          {/* Back Link */}
          <div className="text-center">
            <a href="/" className="text-purple-300 hover:text-pink-300 transition-colors text-sm font-mono">
              ← Back to join
            </a>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .payment-container {
          background: rgba(0, 0, 0, 0.95);
          border: 2px solid;
          border-image: linear-gradient(135deg, #A855F7, #EC4899, #F472B6) 1;
          border-radius: 15px;
          padding: 2rem;
          box-shadow: 
            0 0 30px rgba(168, 85, 247, 0.4),
            0 0 60px rgba(236, 72, 153, 0.3),
            inset 0 0 30px rgba(168, 85, 247, 0.1);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          position: relative;
          overflow: hidden;
        }

        @media (min-width: 640px) {
          .payment-container {
            padding: 3rem;
          }
        }

        .payment-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, transparent 30%, rgba(168, 85, 247, 0.1) 50%, transparent 70%);
          pointer-events: none;
        }

        .subscription-header {
          border: 1px solid;
          border-image: linear-gradient(135deg, #A855F7, #EC4899) 1;
          background: linear-gradient(135deg, rgba(168, 85, 247, 0.15), rgba(236, 72, 153, 0.15));
          padding: 1.5rem;
          border-radius: 8px;
          margin: 1rem 0;
        }

        .payment-input {
          transition: all 0.3s ease;
        }

        .payment-input:hover {
          border-color: rgba(168, 85, 247, 0.8);
          box-shadow: 0 0 15px rgba(168, 85, 247, 0.3);
        }

        .payment-button {
          background: linear-gradient(135deg, #A855F7, #EC4899, #F472B6);
          border: 2px solid #EC4899;
          color: #000;
          font-weight: 900;
          text-shadow: 0 1px 2px rgba(255, 255, 255, 0.3);
          box-shadow: 
            0 0 20px rgba(168, 85, 247, 0.6),
            0 0 40px rgba(236, 72, 153, 0.4),
            inset 0 0 20px rgba(255, 255, 255, 0.1);
          position: relative;
          overflow: hidden;
        }

        .payment-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
          transition: left 0.5s;
        }

        .payment-button:hover::before {
          left: 100%;
        }

        .payment-button:hover {
          transform: translateY(-2px);
          box-shadow: 
            0 5px 30px rgba(168, 85, 247, 0.8),
            0 5px 50px rgba(236, 72, 153, 0.6),
            inset 0 0 25px rgba(255, 255, 255, 0.2);
        }

        /* Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #000;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #A855F7, #EC4899);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #9333EA, #DB2777);
        }
      `}</style>
    </div>
  )
}
