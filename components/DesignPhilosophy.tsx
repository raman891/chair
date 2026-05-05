import { getImage } from "@/data/imageMap";
import Image from "next/image";

const philosophyItems = [
  {
    number: "01",
    title: "Simplicity",
    description:
      "Designs that are clear and uncluttered, letting beauty and function shine effortlessly.",
    image: "promo-art-of-rest",
  },
  {
    number: "02",
    title: "Challenge",
    description:
      "Constantly pushing boundaries to create work that is bold, meaningful, and unexpected.",
    image: "promo-outdoor",
  },
  {
    number: "03",
    title: "Timeless",
    description:
      "Pieces that remain elegant and relevant, standing the test of time in both style and quality.",
    image: "promo-elegance",
  },
];

export default function DesignPhilosophy() {
  return (
    <section className="section-padding py-20 bg-secondary">
      <p className="text-label mb-3">Vision</p>

      <h2 className="text-3xl md:text-4xl mb-12">
        Our Design Philosophy
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {philosophyItems.map((item) => (
          <div key={item.number} className="group">
            <span className="text-sm text-muted-foreground">
              {item.number}
            </span>

            {/* Image */}
            <div className="relative overflow-hidden aspect-[4/5] mt-3 mb-5">
              <Image
                src={getImage(item.image)}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <h3 className="text-xl mb-2">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}