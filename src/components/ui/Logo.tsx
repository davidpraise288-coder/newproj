'use client'

import { motion } from 'framer-motion'

interface LogoProps {
  className?: string
  animated?: boolean
}

export function Logo({ className = "h-8 w-8", animated = true }: LogoProps) {
  const MotionSVG = animated ? motion.svg : 'svg'
  const MotionPath = animated ? motion.path : 'path'
  
  return (
    <MotionSVG
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...(animated && {
        initial: { scale: 0.8, rotate: -10 },
        animate: { scale: 1, rotate: 0 },
        transition: { type: "spring", stiffness: 200, damping: 20 }
      })}
    >
      {/* Outer ring */}
      <MotionPath
        d="M20 2C30.4934 2 39 10.5066 39 21C39 31.4934 30.4934 40 20 40C9.50659 40 1 31.4934 1 21C1 10.5066 9.50659 2 20 2Z"
        stroke="url(#gradient1)"
        strokeWidth="2"
        fill="none"
        {...(animated && {
          initial: { pathLength: 0, rotate: 0 },
          animate: { pathLength: 1, rotate: 360 },
          transition: { duration: 2, ease: "easeInOut", repeat: Infinity, repeatDelay: 3 }
        })}
      />
      
      {/* Inner hexagon */}
      <MotionPath
        d="M20 8L28 13V23L20 28L12 23V13L20 8Z"
        fill="url(#gradient2)"
        {...(animated && {
          initial: { scale: 0 },
          animate: { scale: 1 },
          transition: { delay: 0.5, type: "spring", stiffness: 300, damping: 25 }
        })}
      />
      
      {/* Center diamond */}
      <MotionPath
        d="M20 12L24 16L20 20L16 16L20 12Z"
        fill="url(#gradient3)"
        {...(animated && {
          initial: { scale: 0, rotate: 45 },
          animate: { scale: 1, rotate: 0 },
          transition: { delay: 1, type: "spring", stiffness: 400, damping: 20 }
        })}
      />
      
      <defs>
        <linearGradient id="gradient1" x1="1" y1="1" x2="39" y2="39" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0ea5e9" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="gradient2" x1="12" y1="8" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0ea5e9" stopOpacity="0.8" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="gradient3" x1="16" y1="12" x2="24" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#e0f2fe" />
        </linearGradient>
      </defs>
    </MotionSVG>
  )
}