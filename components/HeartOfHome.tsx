import Link from "next/link";
import { getImage } from "@/data/imageMap";
import Image from "next/image";

export default function HeartOfHome() {
  return (
    <section className="section-padding py-20">
      
      {/* Text Content */}
      <div className="text-center mb-12">
        <p className="text-label mb-3">The Heart of Home</p>

        <h2 className="text-3xl md:text-4xl max-w-2xl mx-auto">
          Home is not just shelter — it's where your heart feels at peace
        </h2>

        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
          Our furniture transforms any space into a true sanctuary. Each piece combines comfort, style, and quality, creating an environment where your heart feels at peace and every moment at home is meaningful.
        </p>

        <Link
          href="/shop"
          className="inline-block mt-8 border border-foreground px-8 py-3 text-sm hover:bg-primary hover:text-white transition"
        >
          View products
        </Link>
      </div>

      {/* Image */}
      <div className="relative overflow-hidden aspect-[16/7]">
        <Image
          src={getImage("promo-heart-home")}
          alt="Heart of Home"
          fill
          className="object-cover"
        />
      </div>

    </section>
  );
}