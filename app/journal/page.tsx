import Link from "next/link";
import Image from "next/image";
import productsData from "@/data/products.json";
import { getImage } from "@/data/imageMap";

export default function JournalPage() {
  const posts = productsData.blogPosts;
  const featuredPost = posts[0];
  const otherPosts = posts.slice(1);

  return (
    <div className="min-h-screen bg-background">
      <main>

        {/* Breadcrumb */}
        <div className="section-padding py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/">Home</Link>
            <span>›</span>
            <span className="text-foreground">Journal</span>
          </div>
        </div>

        {/* Title */}
        <div className="section-padding py-6">
          <h1 className="font-display text-5xl md:text-7xl">
            Journal
          </h1>
        </div>

        {/* Featured */}
        {featuredPost && (
          <section className="section-padding py-10">
            <Link href={`/journal/${featuredPost.id}`} className="group">
              <div className="flex flex-col md:flex-row gap-8">

                {/* Image */}
                <div className="md:w-1/2 relative">
                  <span className="absolute -left-6 top-0 text-xs text-muted-foreground [writing-mode:vertical-rl] rotate-180">
                    {featuredPost.date}
                  </span>

                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={getImage(featuredPost.image)}
                      alt={featuredPost.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="md:w-1/2 flex flex-col justify-center">
                  <h2 className="font-display text-3xl md:text-4xl group-hover:text-muted-foreground transition">
                    {featuredPost.title}
                  </h2>

                  <p className="text-muted-foreground mt-4 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center gap-4 mt-6">
                    <span className="text-xs border px-2 py-0.5">
                      {featuredPost.tag}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {featuredPost.author}
                    </span>
                  </div>
                </div>

              </div>
            </Link>
          </section>
        )}

        {/* Grid */}
        <section className="section-padding py-10 border-t">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">

            {otherPosts.map((post) => (
              <Link
                key={post.id}
                href={`/journal/${post.id}`}
                className="group"
              >
                <div className="flex items-start gap-2">

                  <span className="text-xs text-muted-foreground [writing-mode:vertical-rl] rotate-180 mt-1">
                    {post.date}
                  </span>

                  <div className="flex-1">
                    <div className="relative aspect-[4/3] mb-4 overflow-hidden">
                      <Image
                        src={getImage(post.image)}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <h3 className="text-lg group-hover:text-muted-foreground transition">
                      {post.title}
                    </h3>

                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-xs border px-2 py-0.5">
                        {post.tag}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {post.author}
                      </span>
                    </div>
                  </div>

                </div>
              </Link>
            ))}

          </div>
        </section>

      </main>
    </div>
  );
}