"use client";

import { useState } from "react";
import { getImage } from "@/data/imageMap";
import Image from "next/image";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // optional: API call later
    console.log("Subscribed:", email);

    setEmail("");
  };

  return (
    <section className="relative overflow-hidden">
      <div className="flex flex-col md:flex-row">

        {/* Form Side */}
        <div className="md:w-1/2 section-padding py-20 flex flex-col justify-center bg-secondary">
          
          <h2 className="text-3xl mb-6">
            Join our Newsletter
          </h2>

          <form onSubmit={handleSubmit} className="flex max-w-md">
            <input
              type="email"
              required
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
            />

            <button
              type="submit"
              className="bg-primary text-white px-6 py-3 text-sm font-medium hover:bg-black transition"
            >
              Subscribe
            </button>
          </form>

          <p className="text-xs text-muted-foreground mt-4 max-w-md leading-relaxed">
            By clicking "Subscribe", I agree with{" "}
            <a href="#privacy" className="underline">Privacy Policy</a> and{" "}
            <a href="#terms" className="underline">Terms of Use</a>
          </p>
        </div>

        {/* Image Side */}
        <div className="md:w-1/2 relative aspect-[16/9] md:aspect-auto">
          <Image
            src={getImage("promo-elegance")}
            alt="Newsletter"
            fill
            className="object-cover"
          />
        </div>

      </div>
    </section>
  );
}