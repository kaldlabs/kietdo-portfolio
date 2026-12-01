"use client"

import { motion } from "motion/react"
import React from "react"

type LogoProps = {
  className?: string
}

export const Logo: React.FC<LogoProps> = ({ className }) => {
  const containerVariants = {
    initial: {},
    hover: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const letterVariants = {
    initial: {
      y: 0,
      scale: 1,
      rotate: 0,
    },
    hover: {
      scale: [1, 1.15, 1],
      y: [0, -3, 0],
      rotate: [0, -4, 0],
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width="80"
      height="40"
      viewBox="0 0 80 40"
      fill="none"
      className={`${className || ""} dark:fill-white fill-black cursor-pointer`}
      variants={containerVariants}
      initial="initial"
      whileHover="hover"
      aria-label="Kiet Do logo"
    >
      {["K", "A", "L", "D"].map((letter, i) => (
        <motion.text
          key={letter}
          x={2 + i * 20}
          y="28"
          fontFamily="var(--font-plus-jakarta), sans-serif"
          fontSize="24"
          fontWeight="600"
          letterSpacing="1"
          className="dark:fill-white fill-black"
          variants={letterVariants}
        >
          {letter}
        </motion.text>
      ))}
    </motion.svg>
  )
}
