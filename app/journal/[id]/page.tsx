import Link from "next/link";
import Image from "next/image";
import productsData from "@/data/products.json";
import { getImage } from "@/data/imageMap";

interface Props {
  params: { id: string };
}

export default function JournalArticle({ params }: Props) {
  const { id } = params;

  const post = productsData.blogPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <div className="section-padding py-40 text-center">
          <h1 className="font-display text-4xl">Article not found</h1>

          <Link href="/journal" className="text-sm underline mt-4 inline-block">
            Back to Journal
          </Link>
        </div>
      </div>
    );
  }

  const otherPosts = productsData.blogPosts
    .filter((p) => p.id !== id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <main>

        {/* Breadcrumb */}
        <div className="section-padding py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">

            <Link href="/">Home</Link>
            <span>›</span>

            <Link href="/journal">Journal</Link>
            <span>›</span>

            <span className="text-foreground">{post.title}</span>
          </div>
        </div>

        {/* Hero */}
        <section className="section-padding py-8">
          <div className="flex items-center gap-4 mb-6 text-xs text-muted-foreground">
            <span className="border px-2 py-0.5">{post.tag}</span>
            <span>{post.date}</span>
            <span>by {post.author}</span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl max-w-3xl">
            {post.title}
          </h1>
        </section>

        {/* Image */}
        <section>
          <div className="relative w-full aspect-[21/9]">
            <Image
              src={getImage(post.image)}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>
        </section>

        {/* Content */}
        <section className="section-padding py-16">
          <div className="max-w-3xl mx-auto">
            {post.content.split("\n\n").map((para, i) => (
              <p key={i} className="leading-relaxed mb-6">
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* Related */}
        {otherPosts.length > 0 && (
          <section className="section-padding py-16 border-t">
            <h2 className="font-display text-2xl mb-8">
              More stories
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {otherPosts.map((p) => (
                <Link
                  key={p.id}
                  href={`/journal/${p.id}`}
                  className="group"
                >
                  <div className="relative aspect-[4/3] mb-4 overflow-hidden">
                    <Image
                      src={getImage(p.image)}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <span className="text-xs text-muted-foreground">
                    {p.date}
                  </span>

                  <h3 className="text-lg mt-1 group-hover:text-muted-foreground">
                    {p.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}

      </main>
    </div>
  );
}