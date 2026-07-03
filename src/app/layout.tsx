import type { Metadata } from "next";
import { Chakra_Petch, Space_Grotesk } from "next/font/google";
import "./globals.css";

// Squared, techy display face for headlines, paired with a clean humane
// grotesque for body copy — the retro-futuristic type system.
const display = Chakra_Petch({
  variable: "--ag-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = Space_Grotesk({
  variable: "--ag-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rajat Kaliani — AI / Software Engineer",
  description:
    "Rajat Kaliani — AI & software engineer at UC Irvine building intelligent systems across ML, backend, and cloud. RAG pipelines, search engines, and production systems.",
  metadataBase: new URL("https://rajatkaliani.com"),
  openGraph: {
    title: "Rajat Kaliani — AI / Software Engineer",
    description:
      "Building intelligent systems across ML, backend, and cloud — RAG pipelines, search engines, and production systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      style={{ colorScheme: "dark", background: "#05030a" }}
    >
      <body className="antialiased" style={{ background: "#05030a" }}>
        {children}
      </body>
    </html>
  );
}
