import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jen & Wade — Wedding",
  description:
    "Jen and Wade said I do on April 21, 2024 in Jupiter, FL. Photos, details, and registry.",
  openGraph: {
    title: "Jen & Wade — Wedding",
    description: "Jen and Wade said I do on April 21, 2024 in Jupiter, FL.",
    url: "https://www.jenandwade.com/wedding",
    images: ["https://www.jenandwade.com/images/og.png"],
  },
};

export default function WeddingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
