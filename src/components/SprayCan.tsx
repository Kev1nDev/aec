import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './SprayCan.css'

export function SprayCan() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canRef = useRef<SVGSVGElement>(null)
  const capRef = useRef<SVGGElement>(null)
  const sprayRef = useRef<SVGGElement>(null)
  const particlesRef = useRef<SVGGElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const glowRingRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (!isLoaded) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 })

      tl.fromTo(canRef.current, {
        rotationY: 0,
        y: 0,
      }, {
        rotationY: 360,
        duration: 6,
        ease: 'none',
      })

      gsap.to(canRef.current, {
        y: -12,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(canRef.current, {
        rotationZ: 3,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(glowRef.current, {
        scale: 1.3,
        opacity: 0.3,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(glowRingRef.current, {
        scale: 1.5,
        opacity: 0,
        duration: 3,
        repeat: -1,
        ease: 'sine.out',
      })

      gsap.to(sprayRef.current, {
        opacity: 0.8,
        duration: 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'steps(3)',
        delay: 1,
      })

      const particles = particlesRef.current?.children
      if (particles) {
        gsap.to(particles, {
          y: () => gsap.utils.random(-50, -10),
          x: () => gsap.utils.random(-25, 25),
          opacity: 0,
          scale: () => gsap.utils.random(0.2, 0.8),
          duration: () => gsap.utils.random(0.6, 1.2),
          stagger: {
            each: 0.08,
            repeat: -1,
          },
          ease: 'power2.out',
        })
      }

    }, containerRef)

    return () => ctx.revert()
  }, [isLoaded])

  return (
    <div className="spray-can" ref={containerRef}>
      <div className="spray-can__glow" ref={glowRef} />
      <div className="spray-can__glow-ring" ref={glowRingRef} />

      <div className="spray-can__perspective">
        <svg
          ref={canRef}
          className="spray-can__svg"
          viewBox="0 0 200 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="canBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2a344d" />
              <stop offset="30%" stopColor="#1f2942" />
              <stop offset="70%" stopColor="#151f37" />
              <stop offset="100%" stopColor="#0f1b3d" />
            </linearGradient>
            <linearGradient id="canShine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="25%" stopColor="rgba(186, 197, 240, 0.08)" />
              <stop offset="45%" stopColor="rgba(186, 197, 240, 0.15)" />
              <stop offset="55%" stopColor="rgba(186, 197, 240, 0.12)" />
              <stop offset="75%" stopColor="transparent" />
            </linearGradient>
            <linearGradient id="capGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3a4569" />
              <stop offset="100%" stopColor="#2a344d" />
            </linearGradient>
            <linearGradient id="nozzleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#45464e" />
              <stop offset="100%" stopColor="#2a344d" />
            </linearGradient>
            <radialGradient id="labelGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(89, 222, 155, 0.2)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <filter id="sprayBlur">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          {/* Spray particles */}
          <g ref={sprayRef} className="spray-can__spray" opacity="0">
            <g ref={particlesRef}>
              {[...Array(15)].map((_, i) => (
                <circle
                  key={i}
                  cx={100 + (i % 4 - 1.5) * 12}
                  cy={25 + Math.floor(i / 4) * 10}
                  r={1.5 + (i % 3)}
                  fill="#59de9b"
                  opacity={0.7 - i * 0.04}
                  filter="url(#sprayBlur)"
                />
              ))}
              {/* Small mist dots */}
              {[...Array(8)].map((_, i) => (
                <circle
                  key={`mist-${i}`}
                  cx={100 + (i % 3 - 1) * 20}
                  cy={15 + Math.floor(i / 3) * 8}
                  r={0.8}
                  fill="#78fbb6"
                  opacity={0.4}
                />
              ))}
            </g>
          </g>

          {/* Can body */}
          <g>
            {/* Shadow underneath */}
            <ellipse cx="100" cy="290" rx="45" ry="6" fill="rgba(0, 0, 0, 0.3)" />

            <rect x="50" y="80" width="100" height="200" rx="8" fill="url(#canBody)" />
            <rect x="50" y="80" width="100" height="200" rx="8" fill="url(#canShine)" />

            {/* Top rim */}
            <rect x="55" y="75" width="90" height="10" rx="3" fill="#2a344d" />
            <rect x="58" y="76" width="84" height="2" rx="1" fill="rgba(186, 197, 240, 0.1)" />

            {/* Bottom rim */}
            <rect x="55" y="275" width="90" height="8" rx="3" fill="#2a344d" />
            <rect x="58" y="276" width="84" height="2" rx="1" fill="rgba(186, 197, 240, 0.08)" />

            {/* Label area */}
            <rect x="60" y="115" width="80" height="110" rx="4" fill="url(#labelGlow)" />
            <rect x="60" y="115" width="80" height="110" rx="4" fill="rgba(0, 166, 105, 0.08)" stroke="rgba(89, 222, 155, 0.25)" strokeWidth="1" />

            {/* AEC text on label */}
            <text x="100" y="152" textAnchor="middle" fontFamily="Barlow Condensed" fontSize="30" fontWeight="700" fill="#59de9b" letterSpacing="3">
              AEC
            </text>

            {/* Horizontal accent line */}
            <line x1="72" y1="160" x2="128" y2="160" stroke="#59de9b" strokeWidth="1" opacity="0.5" />

            {/* Product name */}
            <text x="100" y="175" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7.5" fill="#bac5f0" letterSpacing="1.5">
              SPRAY CERÁMICO
            </text>

            {/* Color indicator bar */}
            <rect x="80" y="183" width="40" height="3" rx="1.5" fill="#59de9b" />

            {/* Specs */}
            <text x="100" y="200" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="6" fill="#909099" letterSpacing="0.5">
              800°C MAX
            </text>
            <text x="100" y="212" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="6" fill="#909099" letterSpacing="0.5">
              400ML
            </text>

            {/* Decorative corner marks */}
            <path d="M64 119 L64 123 L68 123" stroke="rgba(89, 222, 155, 0.3)" strokeWidth="0.5" fill="none" />
            <path d="M136 119 L136 123 L132 123" stroke="rgba(89, 222, 155, 0.3)" strokeWidth="0.5" fill="none" />
            <path d="M64 221 L64 217 L68 217" stroke="rgba(89, 222, 155, 0.3)" strokeWidth="0.5" fill="none" />
            <path d="M136 221 L136 217 L132 217" stroke="rgba(89, 222, 155, 0.3)" strokeWidth="0.5" fill="none" />
          </g>

          {/* Cap */}
          <g ref={capRef}>
            <rect x="65" y="50" width="70" height="30" rx="6" fill="url(#capGrad)" />
            <rect x="68" y="52" width="64" height="3" rx="1.5" fill="rgba(186, 197, 240, 0.08)" />
            <rect x="70" y="45" width="60" height="10" rx="4" fill="#1f2942" />
            <rect x="73" y="46" width="54" height="2" rx="1" fill="rgba(186, 197, 240, 0.06)" />

            {/* Nozzle */}
            <g>
              <rect x="90" y="35" width="20" height="15" rx="3" fill="url(#nozzleGrad)" />
              <rect x="95" y="30" width="10" height="8" rx="2" fill="#1f2942" />
              <circle cx="100" cy="28" r="3" fill="#59de9b" opacity="0.9">
                <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="100" cy="28" r="5" fill="none" stroke="#59de9b" strokeWidth="0.5" opacity="0.4">
                <animate attributeName="r" values="5;8;5" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite" />
              </circle>
            </g>
          </g>

          {/* Highlight reflection */}
          <rect x="65" y="90" width="6" height="180" rx="3" fill="rgba(186, 197, 240, 0.04)" />
        </svg>
      </div>
    </div>
  )
}
