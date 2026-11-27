import type { Metadata } from "next";
import { Auth0Provider } from "@auth0/nextjs-auth0";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Poppy Home — Furniture & home furnishings",
  description: "Affordable Scandinavian-style furniture, lighting, textiles and plants.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Auth0Provider>
          <CartProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </CartProvider>
        </Auth0Provider>
      </body>
    </html>
  );
}
