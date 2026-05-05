"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import productsData from "@/data/products.json";
import { getImage } from "@/data/imageMap";
import Image from "next/image";

const sortOptions = [
  { value: "az", label: "Alphabetically, A-Z" },
  { value: "za", label: "Alphabetically, Z-A" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState("az");

  const filteredProducts = useMemo(() => {
    let items = [...productsData.products];

    if (activeCategory !== "all") {
      items = items.filter((p) => p.category === activeCategory);
    }

    switch (sortBy) {
      case "az":
        items.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "za":
        items.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "price-asc":
        items.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        items.sort((a, b) => b.price - a.price);
        break;
    }

    return items;
  }, [activeCategory, sortBy]);

  const categories = [
    { id: "all", name: "All products", image: "promo-heart-home" },
    ...productsData.collections,
  ];

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* Breadcrumb */}
        <div className="section-padding py-4">
          <div className="flex gap-2 text-sm text-muted-foreground">
            <Link href="/">Home</Link>
            <span>›</span>
            <span className="text-foreground">Products</span>
          </div>
        </div>

        {/* Title + Categories */}
        <div className="section-padding pb-10">
          <h1 className="text-5xl md:text-7xl mb-10">Products</h1>

          {/* Categories */}
          <div className="flex gap-4 overflow-x-auto pb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="flex flex-col items-center gap-2"
              >
                <div
                  className={`w-28 h-28 overflow-hidden ${
                    activeCategory === cat.id ? "ring-2 ring-black" : ""
                  }`}
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={getImage(cat.image)}
                      alt={cat.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                <span className="text-xs">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="section-padding border-y py-4 flex flex-wrap justify-between gap-4">
          <div className="flex gap-3 flex-wrap">
            {["Availability", "Price", "Category", "Color", "Size"].map(
              (filter) => (
                <button key={filter} className="border px-4 py-2 text-sm">
                  {filter}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {filteredProducts.length} items
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border px-3 py-2 text-sm"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Products */}
        <div className="section-padding py-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <ProductCard
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  variants={product.variants}
                  badge={product.badge}
                  soldOut={product.soldOut}
                />
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}