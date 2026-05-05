"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Minus, Plus, Truck } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import productsData from "@/data/products.json";
import { getImage } from "@/data/imageMap";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function ProductDetail() {
  const params = useParams();
  const id = params?.id as string;

  const { addItem } = useCart();

  const product = productsData.products.find((p) => p.id === id);

  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [openSection, setOpenSection] = useState<string | null>(null);

  if (!product) {
    return (
      <div className="min-h-screen bg-background text-center py-40">
        <h1 className="text-4xl">Product not found</h1>
        <Link href="/shop" className="underline mt-4 inline-block">
          Back to Shop
        </Link>
      </div>
    );
  }

  const relatedProducts = productsData.products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        variant: product.variants[selectedVariant],
        size: product.sizes?.[selectedSize],
      },
      quantity
    );

    alert(`${product.name} added to cart`);
  };

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-background">
      <main>

        {/* Breadcrumb */}
        <div className="section-padding py-4">
          <div className="flex gap-2 text-sm text-muted-foreground">
            <Link href="/">Home</Link>
            <span>›</span>
            <Link href="/shop" className="capitalize">
              {product.category}
            </Link>
            <span>›</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>

        {/* Product Section */}
        <section className="flex flex-col lg:flex-row">

          {/* Images */}
          <div className="lg:w-3/5 grid grid-cols-2 gap-1">
            <div className="col-span-2 relative aspect-[4/3]">
              <Image
                src={getImage(product.image)}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>

            {[1, 2].map((i) => (
              <div key={i} className="relative aspect-square">
                <Image
                  src={getImage(product.image)}
                  alt={`${product.name} detail ${i}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Info */}
          <div className="lg:w-2/5 section-padding py-8 lg:py-16 lg:sticky lg:top-20">
            <p className="text-xs text-muted-foreground mb-2">Shift</p>

            <h1 className="text-3xl md:text-4xl">{product.name}</h1>

            <p className="text-xl mt-3">
              ${product.price.toLocaleString()}.00
            </p>

            {/* Stock */}
            <div className="flex items-center gap-2 mt-3">
              <span
                className={`w-2 h-2 rounded-full ${
                  product.soldOut ? "bg-red-500" : "bg-green-600"
                }`}
              />
              <span className="text-sm">
                {product.soldOut ? "Sold Out" : "In Stock"}
              </span>
            </div>

            {/* Variants */}
            {product.variants.length > 0 && (
              <div className="mt-6">
                <p className="text-sm mb-2">
                  Color {product.variants[selectedVariant]}
                </p>

                <div className="flex gap-2">
                  {product.variants.map((v, i) => (
                    <button
                      key={v}
                      onClick={() => setSelectedVariant(i)}
                      className={`px-4 py-2 border ${
                        i === selectedVariant
                          ? "border-black"
                          : "border-gray-300"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div className="mt-6">
                <p className="text-sm mb-2">Size</p>

                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((s, i) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(i)}
                      className={`px-4 py-2 border ${
                        i === selectedSize
                          ? "bg-black text-white"
                          : "border-gray-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4 mt-8">
              <div className="flex items-center border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3"
                >
                  <Minus size={16} />
                </button>

                <span className="px-4">{quantity}</span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3"
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* ✅ Add to Cart */}
              <button
                disabled={product.soldOut}
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white py-3 disabled:opacity-50"
              >
                {product.soldOut ? "Sold Out" : "Add to Cart"}
              </button>
            </div>

            {/* Delivery */}
            <div className="flex items-center gap-3 mt-6 text-sm text-muted-foreground">
              <Truck size={18} />
              <span>
                Delivery in <strong>{product.deliveryTime}</strong>
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground mt-6 border-t pt-6">
              {product.description}
            </p>

            {/* Collapsible */}
            <div className="mt-6 border-t">
              {["Specifications", "Measurements", "Shipping & Returns"].map(
                (section) => (
                  <div key={section} className="border-b">
                    <button
                      onClick={() => toggleSection(section)}
                      className="w-full flex justify-between py-4"
                    >
                      {section}
                      <span>
                        {openSection === section ? "−" : "+"}
                      </span>
                    </button>

                    {openSection === section && (
                      <div className="pb-4 text-sm text-muted-foreground">
                        Sample content for {section}
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="section-padding py-20">
            <h2 className="text-2xl mb-8">You might be interested</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((p) => (
                <Link key={p.id} href={`/products/${p.id}`}>
                  <ProductCard {...p} />
                </Link>
              ))}
            </div>
          </section>
        )}

      </main>
    </div>
  );
}