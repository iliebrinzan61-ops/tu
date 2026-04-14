import { Star } from "lucide-react";

const reviews = [
  { name: "Ion Munteanu", text: "Magazin excelent! Am găsit tot ce aveam nevoie pentru renovarea apartamentului. Prețuri foarte bune și personal amabil.", rating: 5 },
  { name: "Светлана К.", text: "Большой выбор мебели и стройматериалов. Доставка была быстрой, в тот же день. Рекомендую!", rating: 5 },
  { name: "Vasile Cojocaru", text: "Am cumpărat o bucătărie completă și mașina de spălat. Calitate excelentă, preț corect. Mulțumesc echipei KSK!", rating: 5 },
  { name: "Андрей П.", text: "Хороший магазин с большим ассортиментом. Консультанты помогли выбрать подходящие двери. Буду возвращаться.", rating: 4 },
  { name: "Maria Lungu", text: "Servicii de montaj profesionale. Au instalat mobilierul rapid și curat. Recomand cu încredere!", rating: 5 },
  { name: "Николай Р.", text: "Отличное качество электрических материалов. Цены конкурентные, персонал знающий.", rating: 4 },
];

const ReviewsSection = () => (
  <section id="recenzii" className="py-24">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <span className="text-xs font-semibold text-primary uppercase tracking-widest">Recenzii</span>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-2">
          Ce spun <span className="text-gradient">clienții noștri</span>
        </h2>
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className="flex">
            {[1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-5 w-5 fill-primary text-primary" />
            ))}
            <Star className="h-5 w-5 text-primary fill-primary/50" />
          </div>
          <span className="text-lg font-semibold">4.4</span>
          <span className="text-sm text-muted-foreground">din 800+ recenzii</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <div key={r.name} className="rounded-xl border border-border bg-card p-6 hover-lift">
            <div className="flex gap-1 mb-4">
              {Array.from({ length: r.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">"{r.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                {r.name[0]}
              </div>
              <span className="text-sm font-medium">{r.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ReviewsSection;
