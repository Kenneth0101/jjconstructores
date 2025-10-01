import { Award, Clock, Users2, CheckCircle2 } from "lucide-react"

const stats = [
  { icon: Clock, value: "25+", label: "Años de Experiencia" },
  { icon: Users2, value: "500+", label: "Proyectos Completados" },
  { icon: Award, value: "15", label: "Premios Ganados" },
  { icon: CheckCircle2, value: "100%", label: "Clientes Satisfechos" },
]

export function About() {
  return (
    <section id="nosotros" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-wider text-muted-foreground font-mono mb-4">Sobre Nosotros</p>
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
                Construyendo el Futuro con Experiencia
              </h2>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Desde 1998, Edificar ha sido sinónimo de excelencia en construcción. Nuestra empresa se ha consolidado
                como líder en el sector, entregando proyectos que combinan innovación, calidad y sostenibilidad.
              </p>
              <p>
                Contamos con un equipo multidisciplinario de arquitectos, ingenieros y constructores altamente
                capacitados, comprometidos con transformar la visión de nuestros clientes en realidad.
              </p>
              <p>
                Utilizamos las últimas tecnologías en construcción y materiales de primera calidad para garantizar que
                cada proyecto cumpla con los más altos estándares de la industria.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-card border border-border p-8 rounded-lg text-center space-y-3 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-4xl font-serif font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
