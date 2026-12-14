import { Prompt, Inter } from "next/font/google";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { getLocale } from "next-intl/server";
import "@/styles/globals.css";
import JsonLd from "@/components/seo/JsonLd";
import { personSchema } from "@/lib/seo/person";
import { baseUrl, siteName } from "@/lib/seo/metadata";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  // Same origin the canonical/hreflang builder uses, so a relative URL that
  // reaches metadata resolution can never resolve against a different host.
  metadataBase: new URL(baseUrl),
  // Fallback only: every real page sets its own title via createMetadata.
  title: `${siteName} | Digital Product & AI Engineer`,
  description:
    "Åsa Eriksson is a Swedish AI Product Engineer based in Barcelona, specializing in React and Next.js. Building scalable web applications with clean architecture and thoughtful UX. Founder of Tech Beach Mama.",
  // No `keywords`: search engines have ignored the meta keywords tag for web
  // ranking for years, so it was shipping bytes for no benefit.
  // Inherited by every page, so pages no longer restate them.
  authors: [{ name: siteName, url: baseUrl }],
  creator: siteName,
  publisher: siteName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} | Digital Product & AI Engineer`,
    description:
      "Åsa Eriksson is a Swedish AI Product Engineer based in Barcelona, specializing in React and Next.js. Building scalable web applications with clean architecture and thoughtful UX. Founder of Tech Beach Mama.",
    images: [
      {
        url: `${baseUrl}/portfolio-home.webp`,
        width: 1200,
        height: 630,
        alt: "Åsa Eriksson Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Product Engineer & Designer`,
    description: "Product Engineering, UX/UI and AI-powered digital products.",
    images: [`${baseUrl}/portfolio-home.webp`],
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps) {
  const locale = await getLocale();

  return (
    <html lang={locale} suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${prompt.variable} ${inter.variable}`}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            ...personSchema,
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
