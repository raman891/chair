import { getImage } from "@/data/imageMap";
import Image from "next/image";
import Link from "next/link";

export default function DetailsMatter() {
  return (
    <section className="section-padding py-20">
      <div className="flex flex-col md:flex-row gap-10 items-center">
        
        {/* Left Content */}
        <div className="md:w-1/2">
          <p className="text-label mb-3">Details Matter</p>

          <h2 className="text-3xl md:text-4xl mb-6 max-w-lg leading-snug">
            We design furniture that blends artistry, comfort, and individuality — making every home feel truly yours
          </h2>

          <Link
            href="/about"
            className="inline-block border border-foreground px-8 py-3 text-sm hover:bg-primary hover:text-white transition"
          >
            About us
          </Link>
        </div>

        {/* Right Images */}
        <div className="md:w-1/2 grid grid-cols-2 gap-4">
          
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src={getImage("promo-elegance")}
              alt="Details"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative aspect-[3/4] overflow-hidden mt-8">
            <Image
              src={getImage("promo-outdoor")}
              alt="Our Value"
              fill
              className="object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}