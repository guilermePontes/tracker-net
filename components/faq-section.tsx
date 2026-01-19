"use client"

import { useState } from "react"
import { ChevronRight } from "lucide-react"

const faqs = [
  {
    question: "¿Qué es el rastreo de vehículos?",
    answer:
      "El rastreo de vehículos es un sistema que utiliza tecnología GPS para monitorear la ubicación y el movimiento de vehículos en tiempo real. Permite a los propietarios y empresas conocer exactamente dónde se encuentran sus vehículos en cualquier momento.",
  },
  {
    question: "¿Cómo funciona el rastreo de vehículos?",
    answer:
      "El sistema funciona mediante un dispositivo GPS instalado en el vehículo que transmite su ubicación a través de redes celulares. Esta información se envía a servidores seguros y puede ser visualizada a través de nuestra aplicación móvil o plataforma web.",
  },
  {
    question: "¿Cuáles son los beneficios del rastreo de vehículos?",
    answer:
      "Los beneficios incluyen: mayor seguridad contra robos, recuperación rápida de vehículos, control de flotas empresariales, optimización de rutas, reducción de costos de combustible, mantenimiento preventivo y tranquilidad para los propietarios.",
  },
  {
    question: "¿Qué tipos de rastreo de vehículos hay disponibles?",
    answer:
      "Ofrecemos dos tipos principales: el Rastreador BD, que se conecta directamente al sistema eléctrico del vehículo para rastreo continuo, y el TAG, un dispositivo portátil con conexión Bluetooth ideal para objetos personales y seguimiento por iPhone.",
  },
  {
    question: "¿Es legal rastrear vehículos sin el conocimiento de los conductores?",
    answer:
      "La legalidad varía según la jurisdicción y el contexto. En general, los propietarios pueden rastrear sus propios vehículos. Para vehículos de empresa, se recomienda informar a los empleados. Consulte las leyes locales para situaciones específicas.",
  },
  {
    question: "¿Cuánto cuesta un sistema de rastreo de vehículos?",
    answer:
      "Los costos varían según el dispositivo y plan elegido. Ofrecemos opciones para diferentes presupuestos, desde dispositivos básicos hasta soluciones empresariales completas. Contáctenos para obtener un presupuesto personalizado.",
  },
  {
    question: "¿Qué recursos adicionales ofrecen los sistemas de rastreo de vehículos?",
    answer:
      "Además del rastreo, nuestro sistema incluye: alertas personalizables, historial de posiciones, control de gastos, mantenimiento preventivo, geocercas, reportes detallados, control de velocidad y múltiples usuarios por cuenta.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="preguntas" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-primary text-center mb-12">Preguntas frecuentes</h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-border">
              <button
                className="w-full py-4 flex items-center justify-between text-left group"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-tertiary font-medium text-lg group-hover:text-tertiary/80 transition-colors">
                  {faq.question}
                </span>
                <ChevronRight
                  className={`w-6 h-6 text-tertiary transition-transform duration-300 ${
                    openIndex === index ? "rotate-90" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96 pb-4" : "max-h-0"
                }`}
              >
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
