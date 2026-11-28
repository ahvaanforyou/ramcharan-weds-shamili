import type { Metadata } from "next";
import localFont from "next/font/local";
import { weddingConfig } from "@/data/wedding-data";
import socialPreview from "@/data/social-preview.generated.json";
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

const siteUrl = new URL("https://vardhan-weds-meera.vercel.app");
const coupleNames = `${weddingConfig.couple.groom.name} & ${weddingConfig.couple.bride.name}`;
const coupleImageUrl = new URL(socialPreview.src, siteUrl).toString();
const invitationTitle = `${coupleNames} | Wedding Invitation`;
const invitationDescription =
  "Celebrate the wedding of Ram Charan and Shamili. Muhurtham: 13 November 2026 at 4:04 AM. Venue: CMR Function Hall, Venkojipalem, Visakhapatnam.";
const invitationImageAlt = `${coupleNames} wedding invitation thumbnail`;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: invitationTitle,
  description: invitationDescription,
  openGraph: {
    title: invitationTitle,
    description: invitationDescription,
    url: siteUrl.toString(),
    images: [
      {
        url: coupleImageUrl,
        width: socialPreview.width,
        height: socialPreview.height,
        alt: invitationImageAlt,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: invitationTitle,
    description: invitationDescription,
    images: [{ url: coupleImageUrl, alt: invitationImageAlt }],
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

