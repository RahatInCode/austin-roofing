import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Expert Roofing & Fencing in Austin | 24-Hour Emergency Service",
  description: "Professional roofing and fencing contractor in Austin, Texas. GAF Certified. Free estimates. 24-hour emergency service available.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-deep-navy">{children}</body>
    </html>
  );
}

