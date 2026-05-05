'use client';

import Link from "next/link";
import Image from "next/image";
import { getImage } from "@/data/imageMap";

const showcases = [
  {
    label: "Contour Collection",
    title: "The Art of Rest",
    description:
      "The perfect chair for quiet moments with a book, a cup of coffee, or simply watching the world go by.",
    image: "promo-art-of-rest",
    link: "/shop",
  },
  {
    label: "Terra Collection",
    title: "Refine the Outdoors",
    description:
      "Sunlight on your skin, a gentle breeze, and furniture that turns your outdoor space into a peaceful retreat.",
    image: "promo-outdoor",
    link: "/shop",
  },
  {
    label: "Aura Collection",
    title: "Elegance in Repose",
    description:
      "A sofa that invites you to sink in, relax, and savor quiet moments or lively conversations with those you love.",
    image: "promo-elegance",
    link: "/shop",
  },
];

const CollectionShowcase = () => {
  return (
    <section className="py-10">
      {showcases.map((item, index) => (
        <div
          key={index}
          className={`flex flex-col ${
            index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
          } min-h-[500px]`}
        >
          {/* Image */}
          <div className="md:w-3/5 relative overflow-hidden min-h-[400px]">
            <Image
              src={getImage(item.image)}
              alt={item.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>

          {/* Content */}
          <div className="md:w-2/5 flex flex-col justify-center section-padding py-12 md:py-20 bg-secondary">
            <p className="text-label mb-4">{item.label}</p>

            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
              {item.title}
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
              {item.description}
            </p>

            <Link
              href={item.link}
              className="inline-block self-start border border-foreground px-8 py-3 text-sm text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Shop now
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
};

export default CollectionShowcase;