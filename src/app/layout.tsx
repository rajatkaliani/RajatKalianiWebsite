import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// Metropolitan editorial type system: a characterful modern serif for display,
// a clean grotesque for body, and a refined mono for technical labels/terminal.
const display = Fraunces({
  variable: "--ag-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const body = Inter({
  variable: "--ag-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = IBM_Plex_Mono({
  variable: "--ag-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      style={{ colorScheme: "light", background: "#f3f1ea" }}
    >
      <body className="antialiased" style={{ background: "#f3f1ea" }}>
        {children}
      </body>
    </html>
  );
}
