import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shashank Surwase | Data Engineer & Analytics Engineer",
  description:
    "Portfolio of Shashank Surwase — Data Engineer and Analytics Engineer specialising in scalable ETL pipelines, BI dashboards, and intelligent automation across e-commerce, EdTech, and renewable energy.",
  keywords: [
    "Data Engineer Portfolio",
    "Analytics Engineer",
    "ETL Pipeline Engineer",
    "BI Developer",
    "Apache Airflow",
    "Redshift",
    "ClickHouse",
    "Power BI",
    "Grafana",
    "Automation Engineer",
    "Dashboard Developer",
  ],
  authors: [{ name: "Shashank Surwase" }],
  openGraph: {
    title: "Shashank Surwase | Data Engineer & Analytics Engineer",
    description:
      "Building scalable data systems, automation platforms, and intelligent analytics ecosystems for modern businesses.",
    type: "website",
    url: "https://shashanksurwase.github.io/Portfolio/",
    images: [{ url: "https://shashanksurwase.github.io/Portfolio/og.png", width: 1200, height: 630, alt: "Shashank Surwase — Data Engineer & Analytics Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shashank Surwase | Data Engineer & Analytics Engineer",
    description: "Scalable data systems, automation, and analytics across e-commerce, edtech, and renewable energy.",
    images: ["https://shashanksurwase.github.io/Portfolio/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
