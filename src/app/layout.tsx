import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mani Bharathy V — DevOps Engineer",
  description: "DevOps / SRE portfolio — Kubernetes, cloud infrastructure, observability, and CI/CD automation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={plexMono.variable}>
      <body className="bg-bg text-ink font-mono antialiased">{children}</body>
    </html>
  );
}