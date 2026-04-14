import storeInterior from "@/assets/store-interior.webp";

const HeroSection = () => (
  <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
    <div className="absolute inset-0">
      <img
        src={storeInterior}
        alt="KSK-Grup magazin"
        className="w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
    </div>

    <div className="container mx-auto px-4 relative z-10 pt-24">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary mb-6 animate-fade-up">
          📍 Hîncești, Moldova
        </div>

        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-up animate-fade-up-delay-1">
          Totul pentru construcții și casă —{" "}
          <span className="text-gradient">rapid și sigur</span>
        </h1>

        <p className="text-lg text-muted-foreground max-w-lg mb-8 animate-fade-up animate-fade-up-delay-2">
          Materiale, mobilă, electrocasnice și soluții electrice într-un singur loc
        </p>

        <div className="flex flex-wrap gap-4 animate-fade-up animate-fade-up-delay-3">
          <a
            href="#categorii"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all shadow-lg hover:shadow-primary/30"
          >
            Vezi produsele
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground hover:bg-secondary/80 transition-all"
          >
            Contactează-ne
          </a>
        </div>

        <div className="flex items-center gap-8 mt-12 animate-fade-up animate-fade-up-delay-4">
          {[
            { num: "10+", label: "Ani experiență" },
            { num: "5000+", label: "Produse" },
            { num: "800+", label: "Recenzii" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl font-heading font-bold text-primary">{s.num}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
