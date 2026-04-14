import { Truck, Settings, MessageSquare, ShieldCheck } from "lucide-react";

const services = [
  { icon: Truck, title: "Livrare în aceeași zi", desc: "Comandă dimineața, primești seara. Rapid și sigur în zona Hîncești." },
  { icon: Settings, title: "Servicii de asamblare", desc: "Echipa noastră montează mobilă și instalează electrocasnice la domiciliu." },
  { icon: MessageSquare, title: "Consultanță specializată", desc: "Specialiștii noștri te ajută să alegi produsele potrivite proiectului tău." },
  { icon: ShieldCheck, title: "Garanție extinsă", desc: "Toate produsele beneficiază de garanție oficială și suport post-vânzare." },
];

const ServicesSection = () => (
  <section id="servicii" className="py-24 bg-secondary/30">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <span className="text-xs font-semibold text-primary uppercase tracking-widest">Servicii</span>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-2">
          De ce să alegi <span className="text-gradient">KSK-Grup</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s) => (
          <div
            key={s.title}
            className="group rounded-xl border border-border bg-card p-7 text-center hover-lift"
          >
            <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
              <s.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
            </div>
            <h3 className="font-heading text-base font-semibold mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
