import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const halant = Halant({
  variable: "--font-halant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VitaTherapy - Premium IV Therapy & Wellness Clinic in Jordan",
  description: "Experience the future of wellness with VitaTherapy. Advanced IV therapy for energy, immunity, and vitality delivered by internationally-trained medical professionals in luxury setting.",
  keywords: "IV therapy Jordan, wellness clinic Amman, IV infusion therapy, premium health treatments, medical wellness, holistic therapy, energy optimization, immunity boost",
  metadataBase: new URL("https://vitatherapy.jo"),
  alternates: {
    canonical: "https://vitatherapy.jo",
  },
  openGraph: {
    title: "VitaTherapy - Experience the Future of Wellness in Jordan",
    description: "Advanced IV therapy for energy, immunity, and vitality. Medical-grade treatments in a luxury healing environment.",
    url: "https://vitatherapy.jo",
    siteName: "VitaTherapy",
    type: "website",
    images: [
      {
        url: "https://vitatherapy.jo/og-image.jpg",
        alt: "VitaTherapy Premium Wellness Clinic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VitaTherapy - Premium IV Therapy in Jordan",
    description: "Experience the future of wellness. Advanced IV therapy delivered by internationally-trained medical professionals.",
    images: ["https://vitatherapy.jo/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${halant.variable} ${inter.variable} ${openSans.variable} antialiased`}
        >
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
          }}
        />
        </body>
      </ServiceWrapper>
    </html>
  );
}