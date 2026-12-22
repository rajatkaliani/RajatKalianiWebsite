import type { Metadata } from "next";
import "./globals.css";

const description =
  "CS student at UC Irvine and SDE intern on AWS Elastic Block Store. Previously GoodRx and KBR / NASA.";

export const metadata: Metadata = {
  title: "Rajat Kaliani",
  description,
  metadataBase: new URL("https://rajatkaliani.vercel.app"),
  openGraph: { title: "Rajat Kaliani", description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
