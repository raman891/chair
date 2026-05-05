"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getImage } from "@/data/imageMap";
import Image from "next/image";

const slides = [
  {
    image: "hero-1",
    title: "Individuality in every detail",
    subtitle:
      "Feel the difference in every surface, every curve, every finish.",
  },
  {
    image: "hero-2",
    title: "Uniqueness in every touch",
    subtitle:
      "Each piece is thoughtfully designed to reflect your personal style and taste.",
  },
  {
    image: "hero-3",
    title: "Personality in every piece",
    subtitle:
      "Furniture that brings character and charm into your home.",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, next]);

  return (
    <section className="relative w-full h-[85vh] min-h-[500px] overflow-hidden">

      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <Image
            src={getImage(slides[current].image)}
            alt={slides[current].title}
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Text Content */}
      <div className="absolute bottom-0 left-0 right-0 section-padding pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl text-white max-w-3xl leading-tight">
              {slides[current].title}
            </h1>

            <p className="text-white/80 mt-4 text-base md:text-lg max-w-lg">
              {slides[current].subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="absolute bottom-6 right-6 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition ${
              i === current ? "bg-white" : "bg-white/40"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}

        <button
          onClick={() => setPaused(!paused)}
          className="ml-2 w-8 h-8 rounded-full border border-white/40 flex items-center justify-center text-white text-xs"
        >
          {paused ? "▶" : "❚❚"}
        </button>
      </div>
    </section>
  );
}