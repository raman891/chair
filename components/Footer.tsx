import Link from "next/link";

const footerLinks = {
  Shop: [
    { label: "Chairs", to: "/shop" },
    { label: "Sofas", to: "/shop" },
    { label: "Tables", to: "/shop" },
    { label: "Kitchen", to: "/shop" },
    { label: "Outdoor", to: "/shop" },
    { label: "Lighting", to: "/shop" },
  ],
  Company: [
    { label: "About", to: "/about" },
    { label: "Journal", to: "/journal" },
    { label: "Contact", to: "/contact" },
    { label: "Careers", to: "/about" },
  ],
  Support: [
    { label: "Shipping", to: "/contact" },
    { label: "Returns", to: "/contact" },
    { label: "FAQ", to: "/contact" },
    { label: "Size Guide", to: "/shop" },
  ],
  Legal: [
    { label: "Privacy Policy", to: "/contact" },
    { label: "Terms of Service", to: "/contact" },
    { label: "Cookie Policy", to: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground section-padding py-16">
      {/* Top Section */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="text-2xl font-bold">
            shift
          </Link>

          <p className="text-sm text-primary-foreground/60 mt-4 max-w-xs">
            Furniture that blends artistry, comfort, and individuality.
          </p>
        </div>

        {/* Links */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 className="text-sm font-medium mb-4">{title}</h4>

            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.to}
                    className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-primary-foreground/40">
          © 2026 Shift. All rights reserved.
        </p>

        <div className="flex gap-6">
          {["Instagram", "Twitter", "Pinterest"].map((social) => (
            <a
              key={social}
              href="#"
              className="text-xs text-primary-foreground/40 hover:text-primary-foreground transition"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}