'use client';

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import productsData from "@/data/products.json";
import { getImage } from "@/data/imageMap";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchOverlay = ({ isOpen, onClose }: SearchOverlayProps) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery("");
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const results =
    query.trim().length > 0
      ? productsData.products
          .filter(
            (p) =>
              p.name.toLowerCase().includes(query.toLowerCase()) ||
              p.category.toLowerCase().includes(query.toLowerCase())
          )
          .slice(0, 6)
      : [];

  const popular = ["Chairs", "Sofas", "Tables", "Outdoor"];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-foreground/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-0 z-[70] bg-background border-b border-border shadow-lg"
          >
            <div className="max-w-4xl mx-auto px-6 py-6">
              
              {/* Input */}
              <div className="flex items-center gap-4">
                <Search size={20} className="text-muted-foreground flex-shrink-0" />

                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search products..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent text-lg text-foreground placeholder:text-muted-foreground outline-none"
                />

                <button
                  onClick={onClose}
                  className="p-2 text-muted-foreground hover:text-foreground"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Content */}
              {query.trim().length === 0 ? (
                <div className="mt-6 pb-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                    Popular searches
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {popular.map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="px-4 py-2 border border-border text-sm text-foreground hover:bg-secondary transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="mt-6 pb-2">
                  <p className="text-sm text-muted-foreground">
                    No results found for "{query}"
                  </p>
                </div>
              ) : (
                <div className="mt-6 pb-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.id}`}
                      onClick={onClose}
                      className="flex gap-3 p-2 hover:bg-secondary transition-colors group"
                    >
                      <div className="w-16 h-16 bg-secondary flex-shrink-0 overflow-hidden relative">
                        <Image
                          src={getImage(product.image)}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm text-foreground group-hover:underline line-clamp-1">
                          {product.name}
                        </p>

                        <p className="text-xs text-muted-foreground capitalize">
                          {product.category}
                        </p>

                        <p className="text-sm font-semibold text-foreground mt-1">
                          ₹{product.price.toLocaleString()}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;