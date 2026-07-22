import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "MILI MESHRAM | LEKH.ART",
  description:
    "Original contemporary paintings by Mili Meshram. Discover expressive artworks inspired by nature, emotion, and modern minimalism.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#ffffff",
              color: "#2B1B12",
              border: "1px solid #E8D5C4",
            },
            success: {
              iconTheme: {
                primary: "#8B4513",
                secondary: "#ffffff",
              },
            },
          }}
        />
      </body>
    </html>
  );
}