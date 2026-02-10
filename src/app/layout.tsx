import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quali | Auditable Risk Intel Through Prediction Markets",
  description: "Transform raw prediction market data into auditable, compliance-ready intelligence for enterprise risk management.",
  keywords: ["prediction markets", "risk intelligence", "supply chain", "enterprise risk", "alternative data", "Kalshi", "Polymarket"],
  openGraph: {
    title: "Quali | Auditable Risk Intel Through Prediction Markets",
    description: "The intelligence layer that makes prediction markets operational for enterprise risk management.",
    url: "https://quali.sh",
    siteName: "Quali",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Quali | Auditable Risk Intel Through Prediction Markets",
    description: "The intelligence layer that makes prediction markets operational for enterprise risk management.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
