import ProductCard from "./ProductCard";
import productsData from "@/data/products.json";
import { getImage } from "@/data/imageMap";
import Image from "next/image";

export default function ShopTheLook() {
  const sofas = productsData.products
    .filter((p) => p.category === "sofas")
    .slice(0, 4);

  return (
    <section className="section-padding py-20">

      <div className="flex flex-col md:flex-row gap-10 items-start">

        {/* Image Side */}
        <div className="md:w-2/5 relative overflow-hidden aspect-[3/4]">
          <Image
            src={getImage("promo-elegance")}
            alt="Shop the look"
            fill
            className="object-cover"
          />
        </div>

        {/* Products Side */}
        <div className="md:w-3/5">

          <h3 className="text-2xl mb-8">
            Shop the look
          </h3>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8">
            {sofas.map((product) => (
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