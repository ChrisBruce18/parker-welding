
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Parker Welding | Custom Fabrication & Machining",
  description:
    "Parker Welding provides welding, machining, custom fabrication, equipment repairs, modifications, and custom metalwork.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
