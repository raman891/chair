import Link from "next/link";
import Image from "next/image";
import { getImage } from "@/data/imageMap";

interface ProductCardProps {
  id?: string;
  name: string;
  price: number;
  image: string;
  variants?: string[];
  badge?: string | null;
  soldOut?: boolean;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  variants = [],
  badge,
  soldOut,
}: ProductCardProps) {
  const content = (
    <div className="group cursor-pointer">

      {/* Image */}
      <div className="relative overflow-hidden aspect-[3/4] bg-secondary mb-4">
        <Image
          src={getImage(image)}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Badge */}
        {badge && (
          <span
            className={`absolute top-4 left-4 text-xs px-3 py-1.5 ${
              soldOut
                ? "bg-black text-white"
                : "bg-accent text-black"
            }`}
          >
            {badge}
          </span>
        )}

        {/* Quick View */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className="w-full bg-black text-white py-3 text-sm font-medium">
            Quick view
          </button>
        </div>
      </div>

      {/* Info */}
      <h3 className="text-base font-medium">{name}</h3>

      <p className="text-sm text-muted-foreground mt-1">
        ${price.toLocaleString()}.00
      </p>

      {/* Variants */}
      {variants.length > 0 && (
        <div className="flex gap-2 mt-2">
          {variants.map((v) => (
            <span key={v} className="text-xs text-muted-foreground">
              {v}
            </span>
          ))}
        </div>
      )}
    </div>
  );

  // With link
  if (id) {
    return (
      <Link href={`/products/${id}`} className="block">
        {content}
      </Link>
    );
  }

  return content;
}