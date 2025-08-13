import type { Metadata } from "next";
import { Inter } from "next/font/google";
// We are removing the globals.css import as the CDN will provide all styles
// import "./globals.css"; 
import { client } from "@/sanity/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Script from "next/script"; // Import the Next.js Script component

const inter = Inter({ subsets: ["latin"] });

async function getSettings() {
  const query = `*[_type == "settings"][0]`;
  const settings = await client.fetch(query);
  return settings;
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    title: settings?.title || "My Sanity + Next.js Site",
    description: settings?.description || "Powered by Next.js and Sanity",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSettings();

  return (
    <html lang="en">
      <head>
        {/* This script loads Tailwind CSS and the Typography plugin from the CDN */}
        <Script src="https://cdn.tailwindcss.com?plugins=typography"></Script>
      </head>
      <body className={`${inter.className} bg-gray-50 flex flex-col min-h-screen`}>
        <Header title={settings?.title || "My Site"} logo={settings?.logo} />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}