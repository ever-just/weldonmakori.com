import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Weldon Makori",
    template: "%s | Weldon Makori",
  },
  description:
    "Weldon Makori — Minneapolis founder of EVERJUST (Custom Agents, Custom Domain, Minnesota.CEO). Former top seller at Tesla and Sleep Number, co-founder and COO of Custom AI Studio.",
  keywords: [
    "Weldon",
    "Weldon Makori",
    "Makori",
    "weldonmakori.com",
    "portfolio",
    "resume",
    "Minneapolis",
  ],
  authors: [{ name: "Weldon Makori" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://weldon.lol",
    siteName: "Weldon Makori",
    title: "Weldon Makori",
    description:
      "Founder of EVERJUST. I build AI products — and I learned to sell long before I learned to code.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Weldon Makori — Founder of EVERJUST, Minneapolis" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Weldon Makori",
    description: "Founder of EVERJUST. I build AI products — and I learned to sell long before I learned to code.",
    images: ["/og.png"],
    creator: "@makori_weldon",
  },
  metadataBase: new URL("https://weldon.lol"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased grain`}
      >
        <Header />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Weldon Makori",
              url: "https://weldon.lol",
              email: "mailto:weldonmakori@outlook.com",
              jobTitle: "Founder",
              worksFor: { "@type": "Organization", name: "EVERJUST", url: "https://everjust.app" },
              alumniOf: { "@type": "CollegeOrUniversity", name: "University of St. Thomas" },
              address: { "@type": "PostalAddress", addressLocality: "Minneapolis", addressRegion: "MN", addressCountry: "US" },
              sameAs: [
                "https://www.linkedin.com/in/weldonmakori/",
                "https://github.com/ever-just",
                "https://x.com/makori_weldon",
                "https://www.instagram.com/actuallyweldon/",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
