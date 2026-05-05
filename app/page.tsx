'use client';

import HeroSlider from "@/components/HeroSlider";
import ProductGrid from "@/components/ProductGrid";
import CollectionsGrid from "@/components/CollectionsGrid";
import FeaturedCollection from "@/components/FeaturedCollection";
import CollectionShowcase from "@/components/CollectionShowcase";
import HeartOfHome from "@/components/HeartOfHome";
import ShopTheLook from "@/components/ShopTheLook";
import ChairsSection from "@/components/ChairsSection";
import DesignPhilosophy from "@/components/DesignPhilosophy";
import DetailsMatter from "@/components/DetailsMatter";
import JournalSection from "@/components/JournalSection";
import PartnersBar from "@/components/PartnersBar";
import Newsletter from "@/components/Newsletter";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSlider />
      <ProductGrid />
      <CollectionsGrid />
      <FeaturedCollection />
      <CollectionShowcase />
      <HeartOfHome />
      <ShopTheLook />
      <ChairsSection />
      <DesignPhilosophy />
      <DetailsMatter />
      <JournalSection />
      <PartnersBar />
      <Newsletter />
    </main>
  );
}