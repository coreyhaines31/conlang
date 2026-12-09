import type { Metadata } from "next";
import { Inter, Noto_Sans_Mono } from "next/font/google";
import Script from "next/script";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

// Both faces cover the IPA symbols the editor shows (ŋ θ ð ʃ ʒ ə ː ˈ …); latin-ext and greek carry them.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "greek"],
});

const notoSansMono = Noto_Sans_Mono({
  variable: "--font-noto-mono",
  subsets: ["latin", "latin-ext", "greek"],
});

export const metadata: Metadata = {
  title: "Conlang: Free Conlang Maker for Constructed Languages",
  description: "A free conlang maker and language generator. Define sounds, generate words and names, design a script, and share your constructed language.",
  metadataBase: new URL('https://conlang.app'),
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/conlang-icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.svg',
  },
  other: {
    'color-scheme': 'light dark',
  },
  openGraph: {
    title: 'Conlang: Free Conlang Maker for Constructed Languages',
    description: 'A free conlang maker and language generator. Define sounds, generate words and names, design a script, and share your constructed language.',
    url: 'https://conlang.app',
    siteName: 'Conlang',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Conlang - Build constructed languages',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Conlang: Free Conlang Maker for Constructed Languages',
    description: 'Build constructed languages with instant feedback.',
    images: ['/og-image.svg'],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`light ${inter.variable} ${notoSansMono.variable}`} style={{ colorScheme: 'light dark' }}>
      <head>
        <meta name="theme-color" content="#FAF8F5" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#171412" media="(prefers-color-scheme: dark)" />
      </head>
      <body
        className="antialiased bg-background text-foreground"
      >
        {children}
        <Toaster />
        <Script
          src="https://tracerkit.com/t.js"
          data-key="tk_NtbKnd0wNnED-OVf"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
