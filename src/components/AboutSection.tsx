import kskBuilding from "@/assets/ksk-building.jpg";

const AboutSection = () => (
  <section id="despre" className="py-24 relative">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative rounded-2xl overflow-hidden group">
          <img
            src={kskBuilding}
            alt="KSK-Grup Company"
            className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="glass rounded-lg px-5 py-3 inline-flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium">Deschidem zilnic 08:00 – 18:00</span>
            </div>
          </div>
        </div>

        <div>
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">Despre noi</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-2 mb-6">
            Partenerul tău de <span className="text-gradient">încredere</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            KSK-Grup Company este un magazin de încredere din Hîncești care oferă o gamă largă de produse pentru construcții și amenajări interioare. Ne remarcăm prin calitate, diversitate și servicii rapide.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Cu o experiență de peste 10 ani pe piața din Moldova, ne-am dedicat să aducem cele mai bune produse la prețuri competitive, oferind consultanță profesională fiecărui client.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { val: "10+", label: "Ani de activitate" },
              { val: "5000+", label: "Produse în stoc" },
              { val: "4.4★", label: "Rating Google" },
              { val: "800+", label: "Clienți mulțumiți" },
            ].map((s) => (
              <div key={s.label} className="rounded-lg bg-secondary p-4 text-center">
                <div className="text-xl font-heading font-bold text-primary">{s.val}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
