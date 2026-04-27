import type { Metadata } from "next";
import { Lilita_One, Space_Mono } from "next/font/google";
import "./globals.css";

const lilitaOne = Lilita_One({
  variable: "--font-lilita-one",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arsenal — Harpalsinh Sindhav",
  description:
    "Developer portfolio built as an Among Us experience. Navigate The Skeld, complete tasks, and discover projects.",
  openGraph: {
    title: "Arsenal — Harpalsinh Sindhav",
    description:
      "Developer portfolio built as an Among Us experience. Navigate The Skeld, complete tasks, and discover projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lilitaOne.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
