import type { Metadata } from "next";
import { Inter, Roboto_Condensed } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "600"],
});

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  variable: "--font-roboto-condensed",
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "NextJS Assignment - Pixel Perfect Landing Page",
  description: "A pixel-perfect, responsive landing page built with Next.js, TypeScript, and Tailwind CSS",
  keywords: ["Next.js", "React", "TypeScript", "Landing Page", "WebbyWolf"],
  authors: [{ name: "WebbyWolf" }],
  creator: "WebbyWolf",
  openGraph: {
    title: "NextJS Assignment - Pixel Perfect Landing Page",
    description: "A pixel-perfect, responsive landing page built with Next.js",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "NextJS Assignment - Pixel Perfect Landing Page",
              "description": "A pixel-perfect, responsive landing page built with Next.js, TypeScript, and Tailwind CSS",
              "url": "https://your-domain.com",
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${robotoCondensed.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

