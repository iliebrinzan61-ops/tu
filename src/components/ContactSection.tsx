import { MapPin, Phone, Clock, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">Contact</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-2">
            Hai la <span className="text-gradient">KSK-Grup</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: MapPin, title: "Adresă", text: "Str. Chiril Botnari 5, Hîncești" },
                { icon: Phone, title: "Telefon", text: "0269 80 008", href: "tel:026980008" },
                { icon: Clock, title: "Program", text: "Lun – Dum: 08:00 – 18:00" },
              ].map((c) => (
                <div key={c.title} className="rounded-xl border border-border bg-card p-5">
                  <c.icon className="h-5 w-5 text-primary mb-3" />
                  <div className="text-xs text-muted-foreground mb-1">{c.title}</div>
                  {c.href ? (
                    <a href={c.href} className="text-sm font-medium hover:text-primary transition-colors">{c.text}</a>
                  ) : (
                    <div className="text-sm font-medium">{c.text}</div>
                  )}
                </div>
              ))}
            </div>

            <div className="rounded-xl overflow-hidden border border-border h-[280px]">
              <iframe
                title="KSK-Grup locație"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2732.5!2d28.5833!3d46.8333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDbCsDUwJzAwLjAiTiAyOMKwMzUnMDAuMCJF!5e0!3m2!1sro!2smd!4v1700000000000"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-8">
            <h3 className="font-heading text-xl font-semibold mb-6">Trimite-ne un mesaj</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Numele tău</label>
                <input
                  type="text"
                  required
                  className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Ion Popescu"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Telefon</label>
                <input
                  type="tel"
                  required
                  className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="+373 69 000 000"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Mesaj</label>
                <textarea
                  required
                  rows={4}
                  className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                  placeholder="Descrie ce produse cauți..."
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all"
              >
                {submitted ? "✓ Mesaj trimis!" : (
                  <>
                    <Send className="h-4 w-4" />
                    Trimite mesajul
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
