import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fleur Bell-Hendriks — Portfolio",
  description: "Commercials, wildlife, and documentaries — films & stills.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
