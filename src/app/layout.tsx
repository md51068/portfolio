import type { Metadata } from "next";
import "./softlife.css";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import SmoothScroll from "@/components/SmoothScroll";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "softlife — a softer society for ambitious women",
  description:
    "softlife is a members' house in London for women who build big things at a humane pace: pilates before pastries, a Thursday supper club, a reading room and a week that runs in seven colours.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-cream text-oxblood antialiased selection:bg-pink-soft selection:text-oxblood">
        <CartProvider>
          <SmoothScroll>
            {children}
            <CartDrawer />
          </SmoothScroll>
        </CartProvider>
      </body>
    </html>
  );
}
