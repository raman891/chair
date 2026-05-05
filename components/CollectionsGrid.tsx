import Link from "next/link";
import { getImage } from "@/data/imageMap";
import productsData from "@/data/products.json";
import Image from "next/image";

export default function CollectionsGrid() {
  return (
    <section className="section-padding py-16">
      <p className="text-label mb-3">Collections</p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6">
        {productsData.collections.map((col) => (
          <Link
            key={col.id}
            href="/shop"
            className="group relative overflow-hidden aspect-[3/4]"
          >
            {/* Image */}
            <div className="relative w-full h-full">
              <Image
                src={getImage(col.image)}
                alt={col.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            {/* Title */}
            <span className="absolute bottom-4 left-4 text-lg text-white font-medium">
              {col.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}