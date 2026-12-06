import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Egypt Pharma - Pharmaceutical Industries Accessories",
  description:
    "Egypt Pharma for Pharmaceutical Industries Accessories, founded on 18th June 2000. Manufacturer of high-quality Aluminium P.P. Caps (28*18 mm), Polyethylene Liners, and Polypropylene Plastic Closures.",
  keywords: [
    "Egypt Pharma",
    "Pharmaceutical Accessories",
    "Aluminium Caps 28*18",
    "P.P. Caps",
    "Pharmaceutical Closures",
    "Polyethylene Liners",
    "Polypropylene Caps",
    "FDA Compliant Caps",
  ],
  authors: [{ name: "Egypt Pharma" }],
  icons: {
    icon: "/images/brand/favicon-32x32.png",
    apple: "/images/brand/logo-6666.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-800 antialiased font-sans">
        <div id="wrapper" className="flex flex-col min-h-screen">
          <Header />
          <main id="primary" className="flex-1 w-full">
            {children}
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      </body>
    </html>
  );
}
