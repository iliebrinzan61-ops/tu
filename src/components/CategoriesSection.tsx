import { Hammer, Sofa, Refrigerator, Zap, Wrench, DoorOpen, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, useCallback } from "react";

import storeInterior from "@/assets/store-interior.webp";
import furniture from "@/assets/furniture.webp";
import kitchen from "@/assets/kitchen.jpg";
import washingMachines from "@/assets/washing-machines.webp";
import electrical from "@/assets/electrical.webp";
import atv from "@/assets/atv.jpg";
import doors from "@/assets/doors.jpg";
import bathroom from "@/assets/bathroom.jpg";

const categories = [
  {
    icon: Hammer, title: "Materiale de construcții",
    desc: "Ciment, nisip, cărămidă, izolații și multe altele",
    images: [storeInterior],
  },
  {
    icon: Sofa, title: "Mobilă",
    desc: "Canapele, dormitoare, bucătării complete",
    images: [furniture, kitchen],
  },
  {
    icon: Refrigerator, title: "Electrocasnice",
    desc: "Mașini de spălat, frigidere, hote",
    images: [washingMachines],
  },
  {
    icon: Zap, title: "Electricitate",
    desc: "Prize, cabluri, întrerupătoare, panouri",
    images: [electrical],
  },
  {
    icon: Wrench, title: "Unelte și echipamente",
    desc: "Scule electrice și manuale profesionale",
    images: [atv],
  },
  {
    icon: DoorOpen, title: "Uși și ferestre",
    desc: "Uși metalice, interioare și accesorii",
    images: [doors, bathroom],
  },
];

const CategoriesSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [selectedCat, setSelectedCat] = useState<number | null>(null);
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const openCategory = (i: number) => {
    setSelectedCat(i);
    setImgIndex(0);
  };

  const close = useCallback(() => setSelectedCat(null), []);

  const currentImages = selectedCat !== null ? categories[selectedCat].images : [];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (selectedCat === null) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setImgIndex((p) => (p + 1) % currentImages.length);
      if (e.key === "ArrowLeft") setImgIndex((p) => (p - 1 + currentImages.length) % currentImages.length);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selectedCat, currentImages.length, close]);

  return (
    <>
      <section id="categorii" className="py-24 relative" ref={ref}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">Produse</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-2">
              Categorii <span className="text-gradient">principale</span>
            </h2>
            <p className="text-sm text-muted-foreground mt-3">Click pe categorie pentru a vedea pozele</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((c, i) => (
              <div
                key={c.title}
                onClick={() => openCategory(i)}
                className={`group rounded-xl border border-border bg-card overflow-hidden hover-lift cursor-pointer ${
                  visible ? `animate-fade-up animate-fade-up-delay-${i % 5 + 1}` : "opacity-0"
                }`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={c.images[0]}
                    alt={c.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  {c.images.length > 1 && (
                    <div className="absolute top-3 right-3 rounded-full bg-primary/90 px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                      {c.images.length} foto
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <c.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">{c.title}</h3>
                  <p className="text-sm text-muted-foreground">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedCat !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="relative max-w-5xl w-full mx-4 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-4">
              <h3 className="font-heading text-2xl font-bold">{categories[selectedCat].title}</h3>
              {currentImages.length > 1 && (
                <p className="text-sm text-muted-foreground mt-1">{imgIndex + 1} / {currentImages.length}</p>
              )}
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-border bg-card">
              <img
                src={currentImages[imgIndex]}
                alt={categories[selectedCat].title}
                className="w-full max-h-[70vh] object-contain bg-card"
              />
            </div>

            {currentImages.length > 1 && (
              <>
                <button
                  onClick={() => setImgIndex((p) => (p - 1 + currentImages.length) % currentImages.length)}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={() => setImgIndex((p) => (p + 1) % currentImages.length)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <button
              onClick={close}
              className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {currentImages.length > 1 && (
              <div className="flex gap-2 justify-center mt-4">
                {currentImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIndex(i)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      i === imgIndex ? "border-primary scale-105" : "border-border opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default CategoriesSection;
