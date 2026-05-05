import ProductCard from "./ProductCard";
import productsData from "@/data/products.json";
import { getImage } from "@/data/imageMap";
import Image from "next/image";

export default function ChairsSection() {
  const chairs = productsData.products
    .filter((p) => p.category === "chairs")
    .slice(0, 4);

  return (
    <section className="section-padding py-20">
      <div className="flex flex-col md:flex-row gap-10">
        
        {/* Left Banner */}
        <div className="md:w-1/4 relative overflow-hidden aspect-[3/4]">
          <Image
            src={getImage("collection-chairs")}
            alt="Chairs"
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          <h3 className="absolute bottom-6 left-6 text-xl text-white">
            Chairs
          </h3>
        </div>

        {/* Products */}
        <div className="md:w-3/4 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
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
    </section>
  );
}