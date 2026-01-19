"use client"

import { ChevronRight } from "lucide-react"
import { GPSMapBackground } from "./gps-map-background"

export function ProductSection() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-45 pointer-events-none">
        <GPSMapBackground />
      </div>

      <div className="container mx-auto relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary">Proteja sus bienes las</h2>
          <h2 className="text-4xl md:text-5xl font-bold text-secondary italic">24 horas del día.</h2>
        </div>

        <div className="flex justify-center mb-16">
          <img
            src="/images/Caixa_Produto_Sem_Fundo.png"
            alt="Empaque del producto Tracker-Net"
            className="max-w-2xl w-full h-auto object-contain"
          />
        </div>

        {/* Product Cards */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {/* BD Tracker Card */}
          <div className="flex flex-col md:flex-row items-stretch gap-0 bg-background rounded-2xl overflow-hidden border-2 border-primary p-4">
            <div className="relative p-4 flex items-center">
              <div className="w-48 h-48 rounded-2xl flex items-center justify-center relative z-10 overflow-hidden">
                <img src="/images/rastreador.png" alt="Rastreador BD" className="w-full h-full object-contain" />
              </div>
            </div>
            <div className="flex-1 border-l-0 md:border-l-2 border-t-2 md:border-t-0 border-primary/20 p-6 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-primary mb-4">Rastreador BD</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                  Fácil instalación
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                  Actualización en tiempo real
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                  Imperceptible
                </li>
              </ul>
            </div>
            <a
              href="#"
              className="group bg-tertiary text-tertiary-foreground px-8 py-6 md:py-0 flex items-center justify-center gap-4 hover:scale-105 transition-transform self-stretch rounded-xl"
            >
              <div className="text-center md:text-right">
                <ChevronRight className="w-8 h-8 mb-2 mx-auto md:mx-0 md:ml-auto transition-transform duration-300 group-hover:translate-x-2" />
                <span className="font-semibold text-lg">Quiero ese</span>
              </div>
            </a>
          </div>

          {/* TAG Card */}
          <div className="flex flex-col md:flex-row items-stretch gap-0 bg-background rounded-2xl overflow-hidden border-2 border-primary p-4">
            <div className="relative p-4 flex items-center">
              <div className="w-48 h-48 rounded-2xl flex items-center justify-center relative z-10 overflow-hidden">
                <img src="/images/tag-site.png" alt="TAG" className="w-full h-full object-contain" />
              </div>
            </div>
            <div className="flex-1 border-l-0 md:border-l-2 border-t-2 md:border-t-0 border-primary/20 p-6 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-primary mb-4">TAG</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                  Pequeño
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                  Conexión Bluetooth
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                  Seguimiento por iPhone
                </li>
              </ul>
            </div>
            <a
              href="#"
              className="group bg-tertiary text-tertiary-foreground px-8 py-6 md:py-0 flex items-center justify-center gap-4 hover:scale-105 transition-transform self-stretch rounded-xl"
            >
              <div className="text-center md:text-right">
                <ChevronRight className="w-8 h-8 mb-2 mx-auto md:mx-0 md:ml-auto transition-transform duration-300 group-hover:translate-x-2" />
                <span className="font-semibold text-lg">Quiero ese</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
