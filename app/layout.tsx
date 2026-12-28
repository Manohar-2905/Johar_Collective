import type { Metadata } from "next";
import "./globals.css";

const title = "Johar Collective | Influencer Marketing in Jharkhand";
const description =
  "Promote your brand with creators across Jharkhand. Johar Collective plans product launches, branded reels and store promotions, from creator selection to reporting.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased selection:bg-mint selection:text-forest">
        {children}
      </body>
    </html>
  );
}
