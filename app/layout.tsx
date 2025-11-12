import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Astound Broadband | Price for Life Internet & Mobile Bundles",
  description:
    "Lock in Astound's Price for Life WiFi plans, bundle Astound Mobile, and connect with Justin Chambers for local support in Bethlehem, PA.",
  openGraph: {
    title: "Astound Broadband | Price for Life Internet & Mobile Bundles",
    description:
      "Explore Astound WiFi plans, Astound Mobile options, and request a personalized quote from local representative Justin Chambers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Astound Broadband | Price for Life Internet & Mobile Bundles",
    description:
      "Get fiber-fast internet with Astound's Price for Life guarantee and bundle Astound Mobile for even more savings.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
