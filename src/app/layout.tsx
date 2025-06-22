
import type { Metadata } from 'next';
import './globals.css';
import { ClientOnlyToaster } from '@/components/shared/ClientOnlyToaster';
import { readDb } from '@/lib/db';

export async function generateMetadata(): Promise<Metadata> {
  try {
    const { siteInfo } = await readDb();
    const defaultOgImage = 'https://placehold.co/1200x630.png';
    const ogImageUrl = siteInfo.ogImageUrl || defaultOgImage;

    return {
      title: siteInfo.defaultSeoTitle,
      description: siteInfo.defaultSeoDescription,
      openGraph: {
        title: siteInfo.defaultSeoTitle,
        description: siteInfo.defaultSeoDescription,
        images: [{ url: ogImageUrl, width: 1200, height: 630 }],
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: siteInfo.defaultSeoTitle,
        description: siteInfo.defaultSeoDescription,
        images: [ogImageUrl],
      },
    };
  } catch (error) {
    console.error("Failed to generate metadata from db.json, using fallback.", error);
    return {
      title: "Atif's Universe - Portfolio",
      description: "Portfolio of Atif - Full-Stack Developer & UI/UX Enthusiast",
    };
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Favicon links - user should manage these in public/ and update here if needed */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        {children}
        <ClientOnlyToaster />
      </body>
    </html>
  );
}
