'use client';

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import SearchOverlay from "@/components/SearchOverlay";

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Features", href: "/shop" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItems, setIsOpen } = useCart();

  return (
    <>
      {/* Announcement */}
      <div className="bg-primary text-primary-foreground text-center py-2.5 text-sm tracking-wide">
        Automatic site-wide discounts at checkout.
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <nav className="section-padding flex items-center justify-between h-[72px]">

          {/* LEFT */}
          <div className="flex items-center gap-8">
            <Link href="/" className="font-display text-2xl font-bold tracking-tight">
              shift
            </Link>

            <ul className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-muted-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">

            <Link
              href="/account"
              className="hidden md:block text-sm hover:text-muted-foreground"
            >
              Account
            </Link>

            <Link
              href="/contact"
              className="hidden md:block text-sm border border-foreground px-5 py-2 hover:bg-primary hover:text-primary-foreground transition"
            >
              Contact
            </Link>

            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 hover:text-muted-foreground"
            >
              <Search size={18} />
            </button>

            {/* Cart */}
            <button
              onClick={() => setIsOpen(true)}
              className="p-2 relative hover:text-muted-foreground"
            >
              <ShoppingBag size={18} />

              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] w-4.5 h-4.5 flex items-center justify-center rounded-full min-w-[18px] min-h-[18px]">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu */}
            <button
              className="md:hidden p-2"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-0 top-[112px] z-40 bg-background border-b border-border md:hidden"
          >
            <ul className="section-padding py-6 flex flex-col gap-4">

              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-lg font-display"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              <li>
                <Link href="/account" onClick={() => setMenuOpen(false)}>
                  Account
                </Link>
              </li>

              <li>
                <Link href="/contact" onClick={() => setMenuOpen(false)}>
                  Contact
                </Link>
              </li>

            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SEARCH OVERLAY */}
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
};

export default Header;