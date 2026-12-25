import type { Metadata, Viewport } from "next";
import { Lora, DM_Sans, Inter } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rob's Birthday Wishlist",
  description:
    "Um mundo digital explorável inspirado no bioma de cerejeiras do Minecraft. Entre, conheça um pouquinho de mim e descubra os desejos.",
  openGraph: {
    title: "Rob's Birthday Wishlist",
    description: "Um mundo feito de pequenas alegrias. Entre no bosque de cerejeiras.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07150e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${lora.variable} ${dmSans.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
