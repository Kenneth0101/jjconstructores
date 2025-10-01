import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const projects = [
  {
    title: "Residencial Vista Hermosa",
    category: "Residencial",
    image: "/modern-glass-building.png",
    description: "Complejo residencial de 120 unidades con amenidades de lujo.",
  },
  {
    title: "Torre Corporativa Central",
    category: "Comercial",
    image: "/modern-office-tower-building-architecture.jpg",
    description: "Edificio de oficinas de 15 pisos en el centro financiero.",
  },
  {
    title: "Casa Moderna Bosques",
    category: "Residencial",
    image: "/contemporary-luxury-house-with-wood-and-concrete.jpg",
    description: "Residencia unifamiliar de diseño contemporáneo.",
  },
]

export function Projects() {
  return (
    <section id="proyectos" className="py-24 bg-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-primary-foreground/70 font-mono mb-4">
            Proyectos Destacados
          </p>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary-foreground mb-6 text-balance">
            Nuestro Trabajo Habla por Sí Mismo
          </h2>
          <p className="text-lg text-primary-foreground/80 text-pretty leading-relaxed">
            Cada proyecto es una oportunidad para crear espacios excepcionales que superan las expectativas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden border-primary-foreground/20 bg-primary-foreground/5 backdrop-blur-sm hover:bg-primary-foreground/10 transition-all duration-300 group"
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6 space-y-3">
                <p className="text-xs uppercase tracking-wider text-primary-foreground/60 font-mono">
                  {project.category}
                </p>
                <h3 className="text-2xl font-serif font-bold text-primary-foreground">{project.title}</h3>
                <p className="text-primary-foreground/70 leading-relaxed">{project.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
