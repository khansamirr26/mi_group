import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "M I Group | Industrial Scrap Disposal & Metal Recycling in Indore",
  description:
    "Your reliable partner for industrial scrap collection, disposal and metal recycling solutions in Indore, Madhya Pradesh.",
  openGraph: {
    title: "M I Group | Industrial Scrap Disposal Services",
    description:
      "Industrial scrap collection, disposal and metal recycling solutions in Indore, Madhya Pradesh.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
