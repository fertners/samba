import type React from "react";
import "@/styles/globals.css";
import { Poppins } from "next/font/google";
import { ThemeProvider } from "@/providers";
import { FloatingCursor } from "@/components";
import type { Metadata } from "next";

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Alternant recherche et développement",
  description:
    "We create minimalist digital experiences that make an impact. Raw, unfiltered, and straight to the point.",
  generator: "Mohamed Djoudir",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Alternant recherche et développement",
    description:
      "We create minimalist digital experiences that make an impact. Raw, unfiltered, and straight to the point.",
    url: "https://your-website-url.com",
    siteName: "Mono",
    images: [
      {
        url: "/image.png",
        width: 1200,
        height: 630,
        alt: "Mono Website Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alternant recherche et développement",
    description:
      "We create minimalist digital experiences that make an impact. Raw, unfiltered, and straight to the point.",
    images: ["/image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"  suppressHydrationWarning>
      <body className={`${poppins.className} bg-white`}>
        <ThemeProvider
          attribute="class"
          // defaultTheme="light"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
        <FloatingCursor />
      </body>
    </html>
  );
}
