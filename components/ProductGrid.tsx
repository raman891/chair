import ProductCard from "./ProductCard";
import productsData from "@/data/products.json";

export default function ProductGrid() {
  const displayProducts = productsData.products.slice(0, 8);

  return (
    <section className="section-padding py-20">

      {/* Heading */}
      <div className="mb-10">
        <p className="text-label mb-3">Products</p>
        <h2 className="text-3xl md:text-4xl">
          Refresh your space
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
        {displayProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            variants={product.variants}
            badge={product.badge}
            soldOut={product.soldOut}
          />
        ))}
      </div>

    </section>
  );
}