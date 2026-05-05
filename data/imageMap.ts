import type { StaticImageData } from "next/image";

// 🔹 Hero Images
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

// 🔹 Products
import productDiningTable from "@/assets/product-dining-table.jpg";
import productLoungeChair from "@/assets/product-lounge-chair.jpg";
import productComfortChair from "@/assets/product-comfort-chair.jpg";
import productCornerSofa from "@/assets/product-corner-sofa.jpg";
import productBlockSofa from "@/assets/product-block-sofa.jpg";
import productModularSofa from "@/assets/product-modular-sofa.jpg";
import productLeatherChair from "@/assets/product-leather-chair.jpg";
import productCoastLounge from "@/assets/product-coast-lounge.jpg";

// 🔹 Collections
import collectionChairs from "@/assets/collection-chairs.jpg";
import collectionSofas from "@/assets/collection-sofas.jpg";
import collectionTables from "@/assets/collection-tables.jpg";
import collectionKitchen from "@/assets/collection-kitchen.jpg";
import collectionOutdoor from "@/assets/collection-outdoor.jpg";
import collectionLighting from "@/assets/collection-lighting.jpg";

// 🔹 Promo
import promoArtOfRest from "@/assets/promo-art-of-rest.jpg";
import promoOutdoor from "@/assets/promo-outdoor.jpg";
import promoElegance from "@/assets/promo-elegance.jpg";
import promoHeartHome from "@/assets/promo-heart-home.jpg";

// 🔹 About
import aboutWorkshop from "@/assets/about-workshop.jpg";
import aboutShowroom from "@/assets/about-showroom.jpg";
import aboutHeadquarters from "@/assets/about-headquarters.jpg";

// 🔥 IMPORTANT: type should be StaticImageData
export const images: Record<string, StaticImageData> = {
  // Hero
  "hero-1": hero1,
  "hero-2": hero2,
  "hero-3": hero3,

  // Products
  "product-dining-table": productDiningTable,
  "product-lounge-chair": productLoungeChair,
  "product-comfort-chair": productComfortChair,
  "product-corner-sofa": productCornerSofa,
  "product-block-sofa": productBlockSofa,
  "product-modular-sofa": productModularSofa,
  "product-leather-chair": productLeatherChair,
  "product-coast-lounge": productCoastLounge,

  // Collections
  "collection-chairs": collectionChairs,
  "collection-sofas": collectionSofas,
  "collection-tables": collectionTables,
  "collection-kitchen": collectionKitchen,
  "collection-outdoor": collectionOutdoor,
  "collection-lighting": collectionLighting,

  // Promo
  "promo-art-of-rest": promoArtOfRest,
  "promo-outdoor": promoOutdoor,
  "promo-elegance": promoElegance,
  "promo-heart-home": promoHeartHome,

  // About
  "about-workshop": aboutWorkshop,
  "about-showroom": aboutShowroom,
  "about-headquarters": aboutHeadquarters,
};

// 🔥 Safe getter
export const getImage = (key: string): StaticImageData => {
  const image = images[key];

  if (!image) {
    console.warn(`Image not found for key: ${key}`);
    // fallback (optional: kisi default image ka import use kar sakte ho)
    return hero1;
  }

  return image;
};