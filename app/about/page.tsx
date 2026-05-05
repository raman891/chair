import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getImage } from "@/data/imageMap";
import Image from "next/image";

const timeline = [
  { year: "1926", text: "The journey begins. The first handcrafted furniture pieces are created, combining traditional techniques with a vision for timeless design." },
  { year: "1940", text: "Expanding horizons. New designs and materials are introduced, blending innovation with classic craftsmanship." },
  { year: "1970", text: "Modern living. The focus shifts to contemporary styles, creating furniture that suits evolving homes and lifestyles." },
  { year: "2020", text: "A new era. Advanced techniques and sustainable practices shape a collection that honors tradition while embracing the future." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Breadcrumb */}
        <div className="section-padding py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/">Home</Link>
            <span>›</span>
            <span className="text-foreground">About</span>
          </div>
        </div>

        {/* Title */}
        <section className="section-padding py-10 md:py-20">
          <h1 className="text-7xl md:text-[10rem] lg:text-[14rem] font-bold">
            Our Story
          </h1>
        </section>

        {/* Intro */}
        <section className="section-padding py-10">
          <div className="flex flex-col md:flex-row gap-10">
            <div className="md:w-1/2">
              <h2 className="text-2xl md:text-3xl">
                Every piece in our collection is thoughtfully designed...
              </h2>
              <p className="mt-6 text-muted-foreground">
                From cozy chairs and sofas to versatile tables...
              </p>
            </div>

            <div className="md:w-1/2 relative h-80">
              <Image
                src={getImage("about-showroom")}
                alt="Showroom"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-padding py-20 bg-secondary">
          <h3 className="text-2xl mb-12">
            From concept to comfort
          </h3>

          <div className="grid md:grid-cols-4 gap-8">
            {timeline.map((item) => (
              <div key={item.year}>
                <span className="text-4xl">{item.year}</span>
                <p className="mt-4 text-sm text-muted-foreground">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}