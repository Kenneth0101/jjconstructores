import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center bg-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-wider text-primary-foreground/70 font-mono">
              Construcción de Excelencia
            </p>
            
            {/* Logo JJ en lugar del texto */}
            <div className="flex justify-center">
              <div className="w-80 h-80 relative">
                <Image
                  src="/logojj.jpg"
                  alt="JJ Constructores - Javier Jerez Ingeniero Civil"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            
            <p className="text-lg sm:text-xl text-primary-foreground/80 max-w-2xl mx-auto text-pretty leading-relaxed">
              Transformamos espacios en realidades. Más de 25 años construyendo proyectos residenciales y comerciales
              con calidad, innovación y compromiso.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8"
              asChild
            >
              <a href="#proyectos">
                Ver Proyectos
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 px-8 bg-transparent"
              asChild
            >
              <a href="#contacto">Solicitar Cotización</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
