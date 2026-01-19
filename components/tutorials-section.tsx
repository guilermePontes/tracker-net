"use client"

import { useState } from "react"
import { Youtube, Instagram } from "lucide-react"
import { TrackerLogo } from "./tracker-logo"

export function TutorialsSection() {
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null)

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Logo */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <TrackerLogo width={800} height={848} color="#334257" />
      </div>

      <div className="container mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Tutoriales y ayuda</h2>
        <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
          ¡Visita nuestro canal de YouTube o nuestro perfil de Instagram y accede a tutoriales y a un canal de ayuda
          directo para ti!
        </p>

        <div className="flex justify-center gap-6">
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`w-20 h-20 bg-tertiary rounded-2xl flex items-center justify-center transition-all duration-300 ${
              hoveredIcon === "youtube" ? "scale-110 shadow-lg" : ""
            }`}
            onMouseEnter={() => setHoveredIcon("youtube")}
            onMouseLeave={() => setHoveredIcon(null)}
          >
            <Youtube className="w-10 h-10 text-primary" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`w-20 h-20 bg-tertiary rounded-2xl flex items-center justify-center transition-all duration-300 ${
              hoveredIcon === "instagram" ? "scale-110 shadow-lg" : ""
            }`}
            onMouseEnter={() => setHoveredIcon("instagram")}
            onMouseLeave={() => setHoveredIcon(null)}
          >
            <Instagram className="w-10 h-10 text-primary" />
          </a>
        </div>
      </div>
    </section>
  )
}
