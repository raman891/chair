const partners = [
  "rene",
  "Flair",
  "Art News",
  "Clark",
  "insider",
  "Tride",
  "Vice",
  "Group",
];

export default function PartnersBar() {
  return (
    <section className="py-16 border-t border-border overflow-hidden">

      {/* Heading */}
      <div className="text-center mb-10">
        <p className="text-sm text-muted-foreground">
          Trusted by our{" "}
          <span className="italic text-foreground">
            customers & partners
          </span>
        </p>
      </div>

      {/* Marquee */}
      <div className="flex animate-slide-left whitespace-nowrap">
        {[...partners, ...partners].map((name, i) => (
          <span
            key={i}
            className="mx-10 text-2xl text-muted-foreground/40 select-none flex-shrink-0"
          >
            {name}
          </span>
        ))}
      </div>

    </section>
  );
}