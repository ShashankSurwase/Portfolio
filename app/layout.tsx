import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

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

const NO_FOUC = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored || 'dark';
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_FOUC }} />
      </head>
      <body className="min-h-screen">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
