import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sameen Shaik | ML Engineer & Systems Builder",
  description:
    "An interactive field index of machine learning systems, experiments, and data products by Sameen Shaik.",
  keywords: [
    "Machine Learning Engineer",
    "Data Scientist",
    "Applied AI",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: "Shaik Mahammed Sameen" }],
  openGraph: {
    title: "Sameen Shaik | ML Engineer & Systems Builder",
    description:
      "An interactive field index of machine learning systems, experiments, and data products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
