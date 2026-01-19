"use client"

import { useState } from "react"
import { Apple, Play } from "lucide-react"
import { TrackerLogo } from "./tracker-logo"

export function AppSection() {
  const [hoveredStore, setHoveredStore] = useState<string | null>(null)
  // Defina aqui o caminho da imagem do mockup (ou deixe vazio para ver o placeholder)
  const appImageSrc = "/images/app_mockup.png"

  return (
    <section id="app" className="py-20 px-4 relative overflow-hidden">
      {/* Background Logo */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <TrackerLogo width={600} height={636} color="#334257" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
            <div className="relative">
              <div className="relative p-6 transition-all duration-500" onMouseEnter={() => {}} onMouseLeave={() => {}}>
                {/* colored card behind the mockup (smaller than the image) */}
                <div className="w-80 md:w-[540px] h-[320px] md:h-[420px] bg-muted rounded-3xl" aria-hidden />

                {/* app image positioned above the card and intentionally larger */}
                {appImageSrc ? (
                  <img
                    src={"images/app_loja.png"}
                    alt="Mockup da app"
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 object-contain rounded-2xl transition-transform duration-500 -rotate-3"
                    style={{ width: 920, maxWidth: "95%" }}
                  />
                ) : (
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-muted-foreground text-center px-4">
                    Imagen: Mockup de dos teléfonos con la app
                    <br />
                    (800x500)
                  </div>
                )}
              </div>
            </div>

          {/* Content */}
          <div className="text-center lg:text-left">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-8">
              <span className="text-primary">APLICACIÓN</span>
              <br />
              <span className="text-secondary">EXCLUSIVA</span>
            </h2>

            {/* Store Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#"
                className={`w-20 h-20 bg-tertiary rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  hoveredStore === "apple" ? "scale-110 w-48" : ""
                }`}
                onMouseEnter={() => setHoveredStore("apple")}
                onMouseLeave={() => setHoveredStore(null)}
              >
                <Apple className="w-10 h-10 text-primary" />
                {hoveredStore === "apple" && (
                  <span className="ml-2 text-primary font-semibold animate-in fade-in">App Store</span>
                )}
              </a>
              <a
                href="#"
                className={`w-20 h-20 bg-tertiary rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  hoveredStore === "play" ? "scale-110 w-48" : ""
                }`}
                onMouseEnter={() => setHoveredStore("play")}
                onMouseLeave={() => setHoveredStore(null)}
              >
                <Play className="w-10 h-10 text-primary fill-primary" />
                {hoveredStore === "play" && (
                  <span className="ml-2 text-primary font-semibold animate-in fade-in">Google Play</span>
                )}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
