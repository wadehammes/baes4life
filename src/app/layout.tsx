import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import classNames from "classnames";
import type { Metadata } from "next";
import { belenosima, sourceSans } from "src/app/fonts";
import "src/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jenandwade.com"),
  title: {
    default: "Jen & Wade",
    template: "%s | Jen & Wade",
  },
  description: "Jen and Wade.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={classNames(
        belenosima.variable,
        sourceSans.variable,
        sourceSans.className,
      )}
    >
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
