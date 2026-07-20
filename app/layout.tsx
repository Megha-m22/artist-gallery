import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anaya Rao Studio | Contemporary Art",
  description:
    "Original contemporary paintings, works on paper, and collector inquiries from Anaya Rao Studio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
