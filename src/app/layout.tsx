import type { Metadata } from "next";
import localFont from "next/font/local";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import "./globals.css";

const cinzel = localFont({
  src: "./fonts/Cinzel-Variable.ttf",
  variable: "--font-cinzel",
  weight: "400 900",
  display: "swap",
});

const cormorant = localFont({
  src: "./fonts/CormorantGaramond-Variable.ttf",
  variable: "--font-cormorant",
  weight: "300 700",
  display: "swap",
});

const notoTelugu = localFont({
  src: "./fonts/NotoSerifTelugu-Variable.ttf",
  variable: "--font-noto-telugu",
  weight: "100 900",
  display: "swap",
});

const plusJakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.ttf",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

const siteUrl = new URL("https://ramcharan-weds-shamili.vercel.app");
const invitationTitle = "Wedding Celebration Invitation";
const invitationDescription =
  "A beautiful invitation celebrating the wedding. Join us for the special occasion!";
const socialImagePath = path.join(process.cwd(), "public", "images", "og-image.png");
const socialImageVersion = createHash("sha256")
  .update(readFileSync(socialImagePath))
  .digest("hex")
  .slice(0, 12);
const socialImageUrl = new URL(`/images/og-image.png?v=${socialImageVersion}`, siteUrl).toString();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: invitationTitle,
  description: invitationDescription,
  alternates: { canonical: siteUrl },
  openGraph: {
    title: invitationTitle,
    description: invitationDescription,
    url: siteUrl.toString(),
    images: [
      {
        url: socialImageUrl,
        width: 1200,
        height: 630,
        alt: "Wedding invitation featuring the bride and groom.",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: invitationTitle,
    description: "Join us in celebrating this special wedding occasion.",
    images: [socialImageUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${cinzel.variable} ${cormorant.variable} ${notoTelugu.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FFF8E9] text-[#4A0B1A] font-sans selection:bg-[#C9A45C]/30 selection:text-[#6D1429]">
        {children}
      </body>
    </html>
  );
}

