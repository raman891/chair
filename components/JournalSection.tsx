import Link from "next/link";
import productsData from "@/data/products.json";
import { getImage } from "@/data/imageMap";
import Image from "next/image";

export default function JournalSection() {
  return (
    <section className="section-padding py-20">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="text-label mb-3">Journal</p>
          <h2 className="text-3xl md:text-4xl">
            Keep up with our latest stories
          </h2>
        </div>

        <Link
          href="/journal"
          className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4"
        >
          Read All
        </Link>
      </div>

      {/* Posts Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {productsData.blogPosts.slice(0, 3).map((post) => (
          <Link
            key={post.id}
            href={`/journal/${post.id}`}
            className="group block"
          >
            <div className="relative overflow-hidden aspect-[4/3] mb-4">
              <Image
                src={getImage(post.image)}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <span className="text-xs text-muted-foreground">
              {post.date}
            </span>

            <h3 className="text-lg mt-2 group-hover:text-muted-foreground transition-colors">
              {post.title}
            </h3>

            <div className="flex items-center gap-3 mt-3">
              <span className="text-xs text-muted-foreground border px-2 py-0.5">
                {post.tag}
              </span>
              <span className="text-xs text-muted-foreground">
                {post.author}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}