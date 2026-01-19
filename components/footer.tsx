import Link from "next/link"
import { Apple, Play } from "lucide-react"
import { TrackerLogo } from "./tracker-logo"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-4 relative overflow-hidden">
      {/* Background Text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <span className="text-[20rem] font-black leading-none">
          Tracker
          <br />
          Net
        </span>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Logo and Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <TrackerLogo width={40} height={42} color="currentColor" />
              <span className="text-2xl font-bold">Tracker-Net</span>
            </div>
            <div className="text-primary-foreground/70 text-sm space-y-1">
              <p className="font-semibold">Tracker-Net</p>
              <p>NIF: 00000000</p>
              <p>Dirección: Madrid - España</p>
            </div>
          </div>

          {/* Términos */}
          <div>
            <h4 className="font-semibold text-tertiary mb-4">TÉRMINOS</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Términos de uso
                </Link>
              </li>
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Política de privacidad
                </Link>
              </li>
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Política de Cookies
                </Link>
              </li>
            </ul>
          </div>

          {/* Accesos */}
          <div>
            <h4 className="font-semibold text-tertiary mb-4">ACCESOS</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Acceso a la aplicación
                </Link>
              </li>
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Acceso a la plataforma
                </Link>
              </li>
            </ul>

            <h4 className="font-semibold text-tertiary mt-6 mb-4">PREGUNTAS</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#preguntas"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  Preguntas frecuentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Tracker-Net */}
          <div>
            <h4 className="font-semibold text-tertiary mb-4">TRACKER-NET</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Acerca de Tracker-Net
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Security Badges */}
            <div className="flex items-center gap-4">
              <div className="bg-primary-foreground rounded-lg px-3 py-2 flex items-center gap-2">
                <div className="w-8 h-8 bg-tertiary rounded flex items-center justify-center">
                  <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
                  </svg>
                </div>
                <div className="text-primary text-xs">
                  <div className="font-bold">GDPR</div>
                  <div>COMPLIANT</div>
                </div>
              </div>
              <div className="bg-primary-foreground rounded-lg px-3 py-2 flex items-center gap-2">
                <span className="text-primary text-xs font-semibold">aepd</span>
                <span className="text-primary text-[10px]">
                  agencia
                  <br />
                  española
                  <br />
                  protección
                  <br />
                  datos
                </span>
              </div>
              <div className="bg-primary-foreground rounded-lg px-3 py-2 flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
                <span className="text-primary text-xs font-bold">SECURE</span>
              </div>
            </div>

            {/* Store Buttons */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="bg-primary-foreground/10 border border-primary-foreground/30 rounded-lg px-4 py-2 flex items-center gap-2 hover:bg-primary-foreground/20 transition-colors"
              >
                <Apple className="w-6 h-6" />
                <div className="text-xs">
                  <div className="text-[10px] opacity-70">Download on the</div>
                  <div className="font-semibold">App Store</div>
                </div>
              </a>
              <a
                href="#"
                className="bg-primary-foreground/10 border border-primary-foreground/30 rounded-lg px-4 py-2 flex items-center gap-2 hover:bg-primary-foreground/20 transition-colors"
              >
                <Play className="w-6 h-6 fill-current" />
                <div className="text-xs">
                  <div className="text-[10px] opacity-70">GET IT ON</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
