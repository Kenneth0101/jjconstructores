import { Building2, Hammer, Ruler, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Building2,
    title: "Construcción Residencial",
    description: "Casas, departamentos y desarrollos habitacionales diseñados para tu estilo de vida.",
  },
  {
    icon: Hammer,
    title: "Construcción Comercial",
    description: "Oficinas, locales comerciales y espacios corporativos funcionales y modernos.",
  },
  {
    icon: Ruler,
    title: "Remodelación",
    description: "Renovamos y transformamos espacios existentes con diseño contemporáneo.",
  },
  {
    icon: Users,
    title: "Asesoría de Proyectos",
    description: "Consultoría integral desde la planificación hasta la entrega final.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-muted-foreground font-mono mb-4">Nuestros Servicios</p>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Soluciones Integrales de Construcción
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Ofrecemos servicios completos de construcción adaptados a las necesidades específicas de cada cliente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="border-border bg-card hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
