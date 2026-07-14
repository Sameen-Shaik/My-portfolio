import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sameen Shaik | Machine Learning Engineer",
  description:
    "Portfolio of Sameen Shaik, a machine learning engineer building production-minded ML systems, data products, and applied AI workflows.",
  keywords: [
    "Machine Learning Engineer",
    "Data Scientist",
    "Applied AI",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: "Shaik Mahammed Sameen" }],
  openGraph: {
    title: "Sameen Shaik | Machine Learning Engineer",
    description:
      "Applied ML portfolio with case studies, systems thinking, and project results.",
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
