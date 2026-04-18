"use client"

import { useState } from "react"
import { motion } from "framer-motion"

interface ProjectCardProps {
  title: string
  description: string
}

export function ProjectCard({ title, description }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group"
    >
      <div
        className="relative h-full overflow-hidden rounded-xl bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 transition-all duration-300 group-hover:border-cyan-500/50"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 rounded-xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />

        <div className="relative flex h-full flex-col p-6">
          <h3 className="text-xl font-bold mb-3">{title}</h3>
          <p className="text-zinc-400 leading-relaxed flex-grow">{description}</p>

          <div className="absolute top-4 right-4">
            <div
              className={`w-3 h-3 rounded-full ${isHovered ? "bg-green-500" : "bg-zinc-500"} transition-colors duration-300`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
