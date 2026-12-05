import { Prompt, Inter } from "next/font/google";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { getLocale } from "next-intl/server";
import "@/styles/globals.css";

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
  metadataBase: new URL("https://asaeriksson.com"),
  title: "Asa Eriksson | Digital Product & AI Engineer",
  description: "Åsa Eriksson is a Swedish AI Product Engineer based in Barcelona, specializing in React and Next.js. Building scalable web applications with clean architecture and thoughtful UX. Founder of Tech Beach Mama.",
  keywords: ["Product Developer", "Product Designer", "Web Developer", "Web Designer", "Web Development", "Web Design", "UX/UI Designer", "UX/UI Design", "UX/UI Development", "React Developer", "React Designer", "React Development", "React Design", "Next.js Developer", "Next.js Designer", "Next.js Development", "Next.js Design", "Cursor", "Claude", "Code Assisted Development", "Headless CMS"],
  authors: [{ name: "Åsa Eriksson", url: "https://asaeriksson.com" }],
  creator: "Åsa Eriksson",
  publisher: "Åsa Eriksson",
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
    siteName: "Åsa Eriksson",
    title: "Asa Eriksson | Digital Product & AI Engineer",
    description: "Åsa Eriksson is a Swedish AI Product Engineer based in Barcelona, specializing in React and Next.js. Building scalable web applications with clean architecture and thoughtful UX. Founder of Tech Beach Mama.",
    images: [{ url: "https://asaeriksson.com/portfolio-home.webp", width: 1200, height: 630, alt: "Åsa Eriksson Portfolio" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Åsa Eriksson | Product Engineer & Designer",
    description:
      "Product Engineering, UX/UI and AI-powered digital products.",
    images: ["/portfolio-home.webp"],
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
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
