"use client"

import { ChevronDown } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex flex-col overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        {/* ============================================
            IMAGEN: Fondo del Hero (SUV + Motocicleta)
            Tamaño recomendado: 1920x1080px
            Reemplazar el div inferior con:
            <img src="/ruta-a-tu-imagen.png" alt="Fondo hero" className="w-full h-full object-cover" />
            ============================================ */}
        <img src="images/fundo_sitio.png" alt="Fondo sitio" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      <div className="relative z-10 text-center mt-16 md:mt-24">
        <div className="relative h-32 md:h-40 flex items-center justify-center">
          <h1 className="absolute text-6xl md:text-8xl lg:text-9xl font-black text-primary animate-text-1">RASTREO</h1>
          <h1 className="absolute text-6xl md:text-8xl lg:text-9xl font-black text-primary animate-text-2">
            RECUPERACIÓN
          </h1>
          <h1 className="absolute text-6xl md:text-8xl lg:text-9xl font-black text-primary animate-text-3">
            PROTECCIÓN
          </h1>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-sm text-tertiary font-medium">Scroll</span>
        <ChevronDown className="w-8 h-8 text-tertiary" />
      </div>
    </section>
  )
}
