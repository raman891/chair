import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";   // ✅ ADD THIS
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>

        <CartProvider>

          {/* Header */}
          <Header />

          {/* Pages */}
          {children}

          {/* Footer */}
          <Footer />

          {/* ✅ GLOBAL CART DRAWER (IMPORTANT) */}
          <CartDrawer />

        </CartProvider>

      </body>
    </html>
  );
}