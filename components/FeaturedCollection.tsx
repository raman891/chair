import ProductCard from "./ProductCard";
import productsData from "@/data/products.json";
import { getImage } from "@/data/imageMap";
import Image from "next/image";
import Link from "next/link";

export default function FeaturedCollection() {
  const chairs = productsData.products
    .filter((p) => p.category === "chairs")
    .slice(0, 3);

  return (
    <section className="section-padding py-20">
      <div className="flex flex-col md:flex-row gap-10">

        {/* Left Banner */}
        <div className="md:w-1/3 relative overflow-hidden aspect-[3/4]">
          
          <Image
            src={getImage("promo-heart-home")}
            alt="Latest Collection"
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          <div className="absolute bottom-6 left-6">
            <p className="text-sm text-white/80 mb-2">
              Latest Collection
            </p>

            <h3 className="text-xl text-white">
              Every home deserves pieces that tell who you are
            </h3>
          </div>
        </div>

        {/* Right Content */}
        <div className="md:w-2/3">
          
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl">Featured</h3>

            <Link
              href="/shop"
              className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4"
            >
              Explore collection
            </Link>
          </div>

          {/* Products */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8">
            {chairs.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                badge={product.badge}
                soldOut={product.soldOut}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}