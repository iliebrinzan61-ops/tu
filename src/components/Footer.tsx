import { Phone, MapPin, Clock } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card/50 py-12">
    <div className="container mx-auto px-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        <div>
          <span className="font-heading text-xl font-bold">
            <span className="text-gradient">KSK</span>-Grup
          </span>
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
            Totul pentru construcții și casă într-un singur loc. Calitate, diversitate, prețuri corecte.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4">Navigare</h4>
          {["Acasă", "Categorii", "Despre noi", "Servicii", "Contact"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/\s/g, "").replace("acasă", "hero").replace("categorii", "categorii").replace("despreeni", "despre")}`}
              className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1"
            >
              {l}
            </a>
          ))}
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4">Categorii</h4>
          {["Materiale de construcții", "Mobilă", "Electrocasnice", "Electricitate", "Uși și ferestre"].map((c) => (
            <span key={c} className="block text-sm text-muted-foreground py-1">{c}</span>
          ))}
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4">Contact</h4>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              Str. Chiril Botnari 5, Hîncești
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary shrink-0" />
              <a href="tel:026980008" className="hover:text-primary transition-colors">0269 80 008</a>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary shrink-0" />
              08:00 – 18:00
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} KSK-Grup Company. Toate drepturile rezervate.
      </div>
    </div>
  </footer>
);

export default Footer;
